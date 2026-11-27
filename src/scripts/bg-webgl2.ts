import { startRafLoop } from './perf-tier';

const RIPPLES = 8;
const COLS = 120;
const ROWS = 58;
const GAP = 0.56;
const WAVE_Y = -3.4;
const FOV_RAD = (58 * Math.PI) / 180;

function perspective(out: Float32Array, fovy: number, aspect: number, near: number, far: number) {
  const f = 1.0 / Math.tan(fovy / 2);
  const nf = 1 / (near - far);
  out.fill(0);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[14] = 2 * far * near * nf;
}

function lookAt(
  out: Float32Array,
  ex: number, ey: number, ez: number,
  tx: number, ty: number, tz: number
) {
  let zx = ex - tx, zy = ey - ty, zz = ez - tz;
  let len = Math.hypot(zx, zy, zz) || 1;
  zx /= len; zy /= len; zz /= len;

  // up = (0, 1, 0)
  let xx = zz, xy = 0, xz = -zx;
  len = Math.hypot(xx, xy, xz) || 1;
  xx /= len; xy /= len; xz /= len;

  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
  out[4] = xy; out[5] = yy; out[6] = yz; out[7] = 0;
  out[8] = xz; out[9] = yz === 0 ? 0 : yz; out[10] = zz; out[11] = 0;
  // fix yz column properly:
  out[1] = yx; out[5] = yy; out[9] = yz;
  out[12] = -(xx * ex + xy * ey + xz * ez);
  out[13] = -(yx * ex + yy * ey + yz * ez);
  out[14] = -(zx * ex + zy * ey + zz * ez);
  out[15] = 1;
}

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function startWebGL2BG(canvas: HTMLCanvasElement, onDemote: () => void): boolean {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: 'high-performance'
  });
  if (!gl) return false;

  const vsSrc = `#version 300 es
    precision highp float;
    layout(location = 0) in vec2 aXZ;
    layout(location = 1) in vec3 aColor;
    layout(location = 2) in float aRnd;

    uniform mat4 uView;
    uniform mat4 uProj;
    uniform float uTime;
    uniform vec4 uRipples[${RIPPLES}];
    uniform float uSize;
    uniform float uScale;
    uniform float uWaveY;

    out vec3 vColor;

    void main() {
      float t = uTime;
      float y = sin(aXZ.x * 0.30 + t * 1.4) * 0.72
              + cos(aXZ.y * 0.21 + t * 0.9) * 0.55;

      float glow = 0.0;
      for (int i = 0; i < ${RIPPLES}; i++) {
        vec4 rp = uRipples[i];
        float age = t - rp.z;
        if (age <= 0.0 || age > 2.6) continue;
        float d = distance(aXZ, rp.xy);
        float ring = sin(d * 2.4 - age * 7.5)
                   * exp(-d * 0.32) * exp(-age * 1.4) * rp.w;
        y += ring;
        glow += max(ring, 0.0) * 2.2;
      }

      vec4 worldPos = vec4(aXZ.x, y + uWaveY, aXZ.y, 1.0);
      vec4 mv = uView * worldPos;
      gl_Position = uProj * mv;

      float distZ = max(-mv.z, 0.2);
      gl_PointSize = clamp(uSize * uScale / distZ, 1.0, 18.0);

      float twinkle = 1.0 + 0.16 * sin(t * (0.5 + aRnd) + aRnd * 6.2831);
      vColor = (aColor * twinkle + vec3(0.09, 0.50, 0.56) * glow)
             * exp(-0.00115 * mv.z * mv.z);
    }`;

  const fsSrc = `#version 300 es
    precision mediump float;
    in vec3 vColor;
    out vec4 fragColor;

    void main() {
      float d = length(gl_PointCoord - 0.5);
      if (d > 0.5) discard;
      float alpha = (1.0 - smoothstep(0.18, 0.5, d)) * 0.78;
      fragColor = vec4(vColor, alpha);
    }`;

  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return false;
  }

  const prog = gl.createProgram();
  if (!prog) return false;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return false;
  }

  const N = COLS * ROWS;
  const xz = new Float32Array(N * 2);
  const colors = new Float32Array(N * 3);
  const rnds = new Float32Array(N);

  // 70% restrained linear Three.js tone + 30% crisp sRGB lift
  const deep = [0.0055, 0.0694, 0.1112];
  const teal = [0.0583, 0.3687, 0.4389];
  const acc = [0.0772, 0.6863, 0.7042];

  let k = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      xz[k * 2] = (c - COLS / 2) * GAP;
      xz[k * 2 + 1] = (r - ROWS / 2) * GAP;
      const depth = r / ROWS;
      const rnd = Math.random();
      const mult = 0.65 + rnd * 0.48;
      if (rnd < 0.04) {
        colors[k * 3] = acc[0] * mult;
        colors[k * 3 + 1] = acc[1] * mult;
        colors[k * 3 + 2] = acc[2] * mult;
      } else {
        const mix = depth * 0.85;
        colors[k * 3] = (teal[0] + (deep[0] - teal[0]) * mix) * mult;
        colors[k * 3 + 1] = (teal[1] + (deep[1] - teal[1]) * mix) * mult;
        colors[k * 3 + 2] = (teal[2] + (deep[2] - teal[2]) * mix) * mult;
      }
      rnds[k] = Math.random();
      k++;
    }
  }

  const vao = gl.createVertexArray();
  const bXZ = gl.createBuffer();
  const bCol = gl.createBuffer();
  const bRnd = gl.createBuffer();
  if (!vao || !bXZ || !bCol || !bRnd) return false;

  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, bXZ);
  gl.bufferData(gl.ARRAY_BUFFER, xz, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  gl.bindBuffer(gl.ARRAY_BUFFER, bCol);
  gl.bufferData(gl.ARRAY_BUFFER, colors, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

  gl.bindBuffer(gl.ARRAY_BUFFER, bRnd);
  gl.bufferData(gl.ARRAY_BUFFER, rnds, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  const uView = gl.getUniformLocation(prog, 'uView');
  const uProj = gl.getUniformLocation(prog, 'uProj');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uRipples = gl.getUniformLocation(prog, 'uRipples');
  const uSize = gl.getUniformLocation(prog, 'uSize');
  const uScale = gl.getUniformLocation(prog, 'uScale');
  const uWaveY = gl.getUniformLocation(prog, 'uWaveY');

  const projMat = new Float32Array(16);
  const viewMat = new Float32Array(16);
  const ripplesFlat = new Float32Array(RIPPLES * 4);
  for (let i = 0; i < RIPPLES; i++) ripplesFlat[i * 4 + 2] = -10;

  let ripHead = 0;
  let dead = false;
  let aspect = 1;
  const ac = new AbortController();

  function resize() {
    if (dead) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    gl!.viewport(0, 0, canvas.width, canvas.height);
    aspect = w / Math.max(h, 1);
    perspective(projMat, FOV_RAD, aspect, 0.1, 120);
  }
  resize();
  window.addEventListener('resize', resize, { signal: ac.signal });

  let t = 0, tx = 0, ty = 0, cx = 0, cy = 0;
  let lastRx = -1e4, lastRy = -1e4, lastRt = 0;
  const tanHalfFov = Math.tan(FOV_RAD / 2);

  function addRipple(clientX: number, clientY: number, amp: number) {
    const ndcX = (clientX / innerWidth) * 2 - 1;
    const ndcY = -(clientY / innerHeight) * 2 + 1;

    const camX = cx * 1.6;
    const camY = 7.2 - cy * 1.1;
    const camZ = 21;

    let fx = -camX, fy = -1 - camY, fz = -camZ;
    const fl = Math.hypot(fx, fy, fz) || 1;
    fx /= fl; fy /= fl; fz /= fl;

    let rx = -fz, ry = 0, rz = fx;
    const rl = Math.hypot(rx, ry, rz) || 1;
    rx /= rl; ry /= rl; rz /= rl;

    const ux = ry * fz - rz * fy;
    const uy = rz * fx - rx * fz;
    const uz = rx * fy - ry * fx;

    const sx = ndcX * aspect * tanHalfFov;
    const sy = ndcY * tanHalfFov;
    let dx = fx + rx * sx + ux * sy;
    let dy = fy + ry * sx + uy * sy;
    let dz = fz + rz * sx + uz * sy;
    const dl = Math.hypot(dx, dy, dz) || 1;
    dx /= dl; dy /= dl; dz /= dl;

    if (Math.abs(dy) < 1e-4) return;
    const hitT = (WAVE_Y - camY) / dy;
    if (hitT <= 0) return;

    const hx = camX + dx * hitT;
    const hz = camZ + dz * hitT;
    const base = ripHead * 4;
    ripplesFlat[base] = hx;
    ripplesFlat[base + 1] = hz;
    ripplesFlat[base + 2] = t;
    ripplesFlat[base + 3] = amp;
    ripHead = (ripHead + 1) % RIPPLES;
  }

  document.addEventListener(
    'pointermove',
    (e) => {
      if (dead) return;
      tx = (e.clientX / innerWidth - 0.5) * 2;
      ty = (e.clientY / innerHeight - 0.5) * 2;
      const now = performance.now();
      const dx = e.clientX - lastRx, dy = e.clientY - lastRy;
      if (now - lastRt > 150 && dx * dx + dy * dy > 4900) {
        lastRx = e.clientX; lastRy = e.clientY; lastRt = now;
        addRipple(e.clientX, e.clientY, 0.45);
      }
    },
    { passive: true, signal: ac.signal }
  );

  document.addEventListener(
    'pointerdown',
    (e) => {
      if (dead) return;
      addRipple(e.clientX, e.clientY, 1.3);
    },
    { signal: ac.signal }
  );

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  gl.clearColor(0, 0, 0, 0);

  let loop: { stop: () => void } | null = null;

  function teardown() {
    if (dead) return;
    dead = true;
    ac.abort();
    loop?.stop();
    gl!.deleteBuffer(bXZ);
    gl!.deleteBuffer(bCol);
    gl!.deleteBuffer(bRnd);
    gl!.deleteVertexArray(vao);
    gl!.deleteProgram(prog);
    canvas.classList.remove('visible');
    canvas.width = canvas.height = 0;
    onDemote();
  }

  loop = startRafLoop(
    (_now, dt) => {
      if (dead) return false;
      t += dt * 0.5;
      cx += (tx - cx) * 0.04;
      cy += (ty - cy) * 0.04;

      lookAt(viewMat, cx * 1.6, 7.2 - cy * 1.1, 21, 0, -1, 0);

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.uniformMatrix4fv(uView, false, viewMat);
      gl.uniformMatrix4fv(uProj, false, projMat);
      gl.uniform1f(uTime, t);
      gl.uniform4fv(uRipples, ripplesFlat);
      gl.uniform1f(uSize, 0.16);
      gl.uniform1f(uScale, canvas.height * 0.5);
      gl.uniform1f(uWaveY, WAVE_Y);
      gl.drawArrays(gl.POINTS, 0, N);
    },
    teardown
  );

  canvas.classList.add('visible');
  return true;
}
