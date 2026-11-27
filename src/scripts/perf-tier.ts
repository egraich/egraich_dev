export type PerfTier = 'low' | 'medium' | 'high';
export type TierOverride = 'auto' | PerfTier;

const TIER_KEY = 'egraich-tier';

export function getTierOverride(): TierOverride {
  try {
    const val = localStorage.getItem(TIER_KEY);
    if (val === 'high' || val === 'medium' || val === 'low') return val;
  } catch {}
  return 'auto';
}

export function setTierOverride(mode: TierOverride): void {
  try {
    if (mode === 'auto') localStorage.removeItem(TIER_KEY);
    else localStorage.setItem(TIER_KEY, mode);
  } catch {}
}

function hasHardwareWebGL2(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) {
      const renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
      if (/swiftshader|llvmpipe|software|microsoft basic render/i.test(renderer)) {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return false;
      }
    }
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function detectTier(): PerfTier {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return 'low';

  const override = getTierOverride();
  if (override !== 'auto') {
    if (override === 'high' && !hasHardwareWebGL2()) return 'medium';
    return override;
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };

  if (nav.connection?.saveData) return 'low';
  if (nav.connection?.effectiveType === '2g' || nav.connection?.effectiveType === 'slow-2g') {
    return 'low';
  }

  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const touch = (navigator.maxTouchPoints || 0) > 0;
  const small = Math.min(screen.width, screen.height) < 780;
  const cores = navigator.hardwareConcurrency || 2;
  const mem = nav.deviceMemory;

  if ((coarse || touch) && small) return 'low';
  if (mem !== undefined && mem <= 1) return 'low';
  if (cores <= 2) return 'medium';
  if (coarse && !small) return 'medium';

  if (cores >= 4 && (mem === undefined || mem >= 4) && hasHardwareWebGL2()) {
    return 'high';
  }
  return 'medium';
}

export interface RafLoop {
  stop: () => void;
}

/**
 * Shared rAF scheduler with rolling 1-second active-frame-budget monitoring.
 * Pauses cleanly when tab is hidden; hidden time never counts against FPS.
 */
export function startRafLoop(
  frameFn: (now: number, dt: number) => boolean | void,
  onLowFps?: () => void
): RafLoop {
  let stopped = false;
  let running = !document.hidden;
  let rafId: number | null = null;
  let lastT = 0;

  let winFrames = 0;
  let winActiveMs = 0;
  let lowStreak = 0;

  function schedule() {
    if (!stopped && running && rafId === null) {
      rafId = requestAnimationFrame(step);
    }
  }

  function step(now: number) {
    rafId = null;
    if (stopped || !running) return;

    const rawDt = lastT > 0 ? now - lastT : 16.67;
    lastT = now;
    const dtMs = Math.min(Math.max(rawDt, 0), 100);
    const dt = dtMs > 0 ? dtMs / 1000 : 0.016;

    if (onLowFps) {
      winFrames++;
      winActiveMs += dtMs;
      if (winActiveMs >= 1000) {
        const fps = (winFrames * 1000) / winActiveMs;
        winFrames = 0;
        winActiveMs = 0;
        if (fps < 45) {
          lowStreak++;
          if (lowStreak >= 3) {
            onLowFps();
            return;
          }
        } else {
          lowStreak = 0;
        }
      }
    }

    if (frameFn(now, dt) !== false) {
      schedule();
    }
  }

  function onVis() {
    if (stopped) return;
    running = !document.hidden;
    if (running) {
      lastT = performance.now();
      winFrames = 0;
      winActiveMs = 0;
      schedule();
    } else if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  document.addEventListener('visibilitychange', onVis);
  if (running) schedule();

  return {
    stop() {
      stopped = true;
      running = false;
      document.removeEventListener('visibilitychange', onVis);
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
    }
  };
}
