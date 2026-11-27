import { startRafLoop } from './perf-tier';

export function startMediumBG(canvas: HTMLCanvasElement, onDemote?: () => void): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  let W = 0, H = 0;
  const parts: Array<{ x: number; y: number; r: number; vx: number; vy: number; ph: number; sp: number; bright: boolean }> = [];
  const rings: Array<{ x: number; y: number; r: number; v: number; a: number }> = [];
  const ac = new AbortController();

  function resize() {
    W = canvas.width = Math.max(1, Math.floor(innerWidth * dpr));
    H = canvas.height = Math.max(1, Math.floor(innerHeight * dpr));
  }
  resize();
  window.addEventListener('resize', resize, { signal: ac.signal });

  const count = Math.max(36, Math.min(85, Math.floor(innerWidth / 16)));
  for (let i = 0; i < count; i++) {
    parts.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: (0.6 + Math.random() * 1.8) * dpr,
      vx: (Math.random() - 0.5) * 0.12 * dpr,
      vy: -(0.05 + Math.random() * 0.16) * dpr,
      ph: Math.random() * Math.PI * 2,
      sp: 0.4 + Math.random() * 0.8,
      bright: Math.random() < 0.25
    });
  }

  let lastSx = -1e4, lastSy = -1e4, lastSt = 0;
  function spawnRing(x: number, y: number, strong: boolean) {
    rings.push({
      x: x * dpr,
      y: y * dpr,
      r: 4 * dpr,
      v: (strong ? 190 : 110) * dpr,
      a: strong ? 0.5 : 0.3
    });
    if (rings.length > 14) rings.shift();
  }

  document.addEventListener(
    'pointermove',
    (e) => {
      const now = performance.now();
      const dx = e.clientX - lastSx, dy = e.clientY - lastSy;
      if (now - lastSt < 180 || dx * dx + dy * dy < 8100) return;
      lastSx = e.clientX; lastSy = e.clientY; lastSt = now;
      spawnRing(e.clientX, e.clientY, false);
    },
    { passive: true, signal: ac.signal }
  );

  document.addEventListener(
    'pointerdown',
    (e) => spawnRing(e.clientX, e.clientY, true),
    { signal: ac.signal }
  );

  let t = 0;
  let loop: { stop: () => void } | null = null;
  loop = startRafLoop(
    (_now, dt) => {
      t += dt;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) { p.y = H + 8; p.x = Math.random() * W; }
        if (p.x < -8) p.x = W + 8;
        if (p.x > W + 8) p.x = -8;
        const a = 0.18 + 0.5 * Math.abs(Math.sin(t * p.sp + p.ph));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = p.bright
          ? `rgba(48,208,211,${a.toFixed(3)})`
          : `rgba(38,145,161,${(a * 0.6).toFixed(3)})`;
        ctx.fill();
      }
      for (let j = rings.length - 1; j >= 0; j--) {
        const g = rings[j];
        g.r += g.v * dt;
        g.a -= dt * 0.3;
        if (g.a <= 0) { rings.splice(j, 1); continue; }
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, 6.2832);
        ctx.strokeStyle = `rgba(48,208,211,${g.a.toFixed(3)})`;
        ctx.lineWidth = 1.2 * dpr;
        ctx.stroke();
      }
    },
    () => {
      ac.abort();
      loop?.stop();
      canvas.classList.remove('visible');
      canvas.width = canvas.height = 0;
      onDemote?.();
    }
  );

  canvas.classList.add('visible');
}
