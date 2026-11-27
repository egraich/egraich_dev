import { detectTier, type PerfTier } from './perf-tier';
import { startWebGL2BG } from './bg-webgl2';
import { startMediumBG } from './bg-canvas2d';
import {
  initCommandPalette,
  initCopyButtons,
  initGithubHydration,
  initLinksDirectory,
  initMobileNav,
  initProjectModal,
  initProjectsInteractive,
  initShortlinksDrawer
} from './ui';

const html = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

let tier: PerfTier = detectTier();
html.classList.add(`tier-${tier}`);

// Year & age from birthday (Oct 22, 2009)
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

document.querySelectorAll('[data-age]').forEach((el) => {
  const now = new Date();
  let age = now.getFullYear() - 2009;
  if (now < new Date(now.getFullYear(), 9, 22)) age--;
  el.textContent = String(age);
});

// Persist explicit language switch
document.querySelectorAll('[data-lang]').forEach((a) => {
  a.addEventListener('click', () => {
    try {
      const lang = a.getAttribute('data-lang');
      if (lang) localStorage.setItem('lang', lang);
    } catch {}
  });
});

// Scroll header & reading progress bar
const header = document.querySelector('.site-header');
const progress = document.querySelector<HTMLElement>('.scroll-progress');
function onScroll() {
  if (header) header.classList.toggle('scrolled', window.scrollY > 24);
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? (window.scrollY / max).toFixed(4) : 0})`;
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Text decode — preserves clean aria-label for screen readers
const GLYPHS = '!<>-_\\/[]{}—=+*^?#';
function decodeText(el: HTMLElement) {
  if ((el as HTMLElement & { __decoded?: boolean }).__decoded) return;
  (el as HTMLElement & { __decoded?: boolean }).__decoded = true;

  if (!el.hasAttribute('aria-label')) {
    const clean = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (clean) el.setAttribute('aria-label', clean);
  }

  const parts: Array<{ node: Text; text: string }> = [];
  for (let i = 0; i < el.childNodes.length; i++) {
    const node = el.childNodes[i];
    if (node.nodeType === 3 && (node.nodeValue || '').replace(/\s+/g, '')) {
      parts.push({ node: node as Text, text: node.nodeValue || '' });
    }
  }
  if (!parts.length) return;

  let len = 0;
  for (let j = 0; j < parts.length; j++) len += parts[j].text.length;

  const dur = 420 + len * 26;
  let t0 = 0;

  function frame(now: number) {
    if (!t0) t0 = now;
    const p = Math.min((now - t0) / dur, 1);
    let solved = Math.floor(p * len);
    for (let k = 0; k < parts.length; k++) {
      const part = parts[k];
      let out = '';
      for (let c = 0; c < part.text.length; c++) {
        const ch = part.text.charAt(c);
        out += solved-- > 0 || ch === ' '
          ? ch
          : GLYPHS.charAt((Math.random() * GLYPHS.length) | 0);
      }
      part.node.nodeValue = out;
    }
    if (p < 1) requestAnimationFrame(frame);
    else for (let m = 0; m < parts.length; m++) parts[m].node.nodeValue = parts[m].text;
  }
  requestAnimationFrame(frame);
}

// Scroll reveal
const reveals = document.querySelectorAll<HTMLElement>('.reveal');
if ('IntersectionObserver' in window && !reduced) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const el = en.target as HTMLElement;
          el.classList.add('in');
          if (el.hasAttribute('data-decode')) decodeText(el);
          io.unobserve(el);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -3% 0px' }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('in'));
}

if (!reduced) {
  document.querySelectorAll<HTMLElement>('[data-decode]').forEach((el) => {
    if (!el.classList.contains('reveal')) decodeText(el);
  });
}

// Active nav link highlight
const navLinks = document.querySelectorAll<HTMLAnchorElement>('.site-nav a[href^="#"]');
if ('IntersectionObserver' in window && navLinks.length) {
  const sectionIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = en.target.id;
        navLinks.forEach((a) => {
          a.classList.toggle('active', id !== 'top' && a.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  document.querySelectorAll('main section[id]').forEach((s) => sectionIO.observe(s));
}

// Card tilt + glare (desktop only)
if (finePointer && !reduced && tier !== 'low') {
  document.querySelectorAll<HTMLElement>('.tilt').forEach((card) => {
    const inner = card.querySelector<HTMLElement>('.tilt-inner');
    if (!inner) return;
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      inner.style.transform =
        `perspective(700px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg)` +
        ` rotateY(${((px - 0.5) * 9).toFixed(2)}deg)`;
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    });
    card.addEventListener('pointerleave', () => {
      inner.style.transform = '';
    });
  });

  document.querySelectorAll<HTMLElement>('.hero-cta .btn, .contact-actions .btn, .social-item').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate3d(${Math.max(-4, Math.min(4, dx * 0.14)).toFixed(1)}px,${Math.max(-4, Math.min(4, dy * 0.16)).toFixed(1)}px,0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

// Custom cursor (high tier + fine pointer only; pauses on hide & hides on window leave)
if (tier === 'high' && finePointer && !reduced) {
  const dot = document.querySelector<HTMLElement>('.cursor-dot');
  const ring = document.querySelector<HTMLElement>('.cursor-ring');
  if (dot && ring) {
    html.classList.add('cursor-fx');
    let mx = -100, my = -100, rx = -100, ry = -100;
    let cursorRaf: number | null = null;
    let cursorVisible = false;

    function setCursorVisibility(visible: boolean) {
      cursorVisible = visible;
      dot!.style.opacity = visible ? '1' : '0';
      ring!.style.opacity = visible ? '1' : '0';
    }

    function loopRing() {
      cursorRaf = null;
      if (document.hidden || !cursorVisible) return;
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring!.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      cursorRaf = requestAnimationFrame(loopRing);
    }

    document.addEventListener(
      'pointermove',
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
        if (!cursorVisible) {
          rx = mx;
          ry = my;
          setCursorVisibility(true);
          if (cursorRaf === null) cursorRaf = requestAnimationFrame(loopRing);
        }
      },
      { passive: true }
    );

    document.documentElement.addEventListener('pointerleave', () => setCursorVisibility(false));
    window.addEventListener('blur', () => setCursorVisibility(false));
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && cursorVisible && cursorRaf === null) {
        cursorRaf = requestAnimationFrame(loopRing);
      }
    });

    document.querySelectorAll('a, button, .chip, select').forEach((el) => {
      el.addEventListener('pointerenter', () => ring.classList.add('hover'));
      el.addEventListener('pointerleave', () => ring.classList.remove('hover'));
    });
  }
}

// Background renderer startup
const canvas = document.getElementById('bg') as HTMLCanvasElement | null;

function setTierClass(next: PerfTier) {
  html.classList.remove('tier-low', 'tier-medium', 'tier-high');
  html.classList.add(`tier-${next}`);
  tier = next;
}

if (canvas && !reduced) {
  if (tier === 'high') {
    const ok = startWebGL2BG(canvas, () => {
      setTierClass('medium');
      startMediumBG(canvas, () => setTierClass('low'));
    });
    if (!ok) {
      setTierClass('medium');
      startMediumBG(canvas, () => setTierClass('low'));
    }
  } else if (tier === 'medium') {
    startMediumBG(canvas, () => setTierClass('low'));
  }
}

// Interactive UI modules
initCopyButtons();
initMobileNav();
initShortlinksDrawer();
initLinksDirectory();
initProjectsInteractive();
initProjectModal();
initGithubHydration();
initCommandPalette();
