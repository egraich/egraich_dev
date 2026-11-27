import { getTierOverride, setTierOverride, type TierOverride } from './perf-tier';

interface ProjectRecord {
  id: string;
  slug: string;
  repo: string;
  date: string;
  category: string;
  tags: string[];
  links: { github: string; paper?: string | null; demo?: string | null; video?: string | null };
  title: string;
  summary: string;
  details: string[];
}

export function showToast(text: string): void {
  const toast = document.getElementById('copy-toast');
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('show');
  window.clearTimeout((toast as unknown as { __tid?: number }).__tid);
  (toast as unknown as { __tid?: number }).__tid = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 2100);
}

export async function copyToClipboard(url: string): Promise<void> {
  const prefix = document.body.getAttribute('data-copied-prefix') || 'Copied:';
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
    } else {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(`${prefix} ${url.replace(/^https?:\/\//, '')}`);
  } catch {
    showToast(url);
  }
}

export function initCopyButtons(): void {
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-copy-url]');
    if (!btn) return;
    const url = btn.getAttribute('data-copy-url');
    if (url) void copyToClipboard(url);
  });
}

export function initMobileNav(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!header || !toggle || !nav) return;

  function setOpen(open: boolean) {
    header!.classList.toggle('nav-open', open);
    toggle!.setAttribute('aria-expanded', open ? 'true' : 'false');
    const lbl = toggle!.getAttribute(open ? 'data-label-close' : 'data-label-open');
    if (lbl) toggle!.setAttribute('aria-label', lbl);
  }

  toggle.addEventListener('click', () => {
    setOpen(!header.classList.contains('nav-open'));
  });

  nav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('nav-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
}

export function initShortlinksDrawer(): void {
  const btn = document.querySelector<HTMLButtonElement>('[data-shortlinks-toggle]');
  const drawer = document.getElementById('shortlinks-drawer');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const next = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', next ? 'true' : 'false');
    drawer.hidden = !next;
  });
}

export function initLinksDirectory(): void {
  const search = document.querySelector<HTMLInputElement>('[data-links-search]');
  const grid = document.querySelector<HTMLElement>('[data-links-grid]');
  const empty = document.querySelector<HTMLElement>('[data-links-empty]');
  const groupBtns = document.querySelectorAll<HTMLButtonElement>('[data-link-group]');
  if (!grid) return;

  let activeGroup = 'all';
  let query = '';
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-link-card]'));

  function apply() {
    let shown = 0;
    for (const card of cards) {
      const grp = card.getAttribute('data-group') || '';
      const hay = card.getAttribute('data-search') || '';
      const ok = (activeGroup === 'all' || grp === activeGroup) && (!query || hay.includes(query));
      card.hidden = !ok;
      if (ok) shown++;
    }
    if (empty) empty.hidden = shown > 0;
  }

  groupBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGroup = btn.getAttribute('data-link-group') || 'all';
      groupBtns.forEach((b) => {
        const isOn = b === btn;
        b.classList.toggle('active', isOn);
        b.setAttribute('aria-selected', isOn ? 'true' : 'false');
      });
      apply();
    });
  });

  search?.addEventListener('input', () => {
    query = search.value.trim().toLowerCase();
    apply();
  });
}

export function initProjectsInteractive(): void {
  const grid = document.querySelector<HTMLElement>('[data-projects-grid]');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-project-card]'));
  const catBtns = document.querySelectorAll<HTMLButtonElement>('.filter-tab[data-cat]');
  const tagBtns = document.querySelectorAll<HTMLButtonElement>('[data-tag-filter]');
  const cardTagBtns = document.querySelectorAll<HTMLButtonElement>('[data-chip-tag]');
  const selectRoot = document.querySelector<HTMLElement>('[data-custom-select]');
  const resetBtn = document.querySelector<HTMLButtonElement>('[data-filter-reset]');
  const emptyEl = document.querySelector<HTMLElement>('[data-projects-empty]');

  let activeCat = 'all';
  let sortMode = selectRoot?.getAttribute('data-value') || 'featured';
  const activeTags = new Set<string>();

  function render() {
    const mode = sortMode;
    const sorted = [...cards].sort((a, b) => {
      if (mode === 'newest') {
        return (b.getAttribute('data-date') || '').localeCompare(a.getAttribute('data-date') || '');
      }
      if (mode === 'stars') {
        const sa = Number(a.getAttribute('data-stars') || 0);
        const sb = Number(b.getAttribute('data-stars') || 0);
        if (sb !== sa) return sb - sa;
      }
      if (mode === 'alpha') {
        return (a.getAttribute('data-title') || '').localeCompare(b.getAttribute('data-title') || '');
      }
      const fa = Number(a.getAttribute('data-featured') || 0);
      const fb = Number(b.getAttribute('data-featured') || 0);
      if (fb !== fa) return fb - fa;
      return Number(a.getAttribute('data-order') || 0) - Number(b.getAttribute('data-order') || 0);
    });

    let visible = 0;
    for (const card of sorted) {
      grid!.appendChild(card);
      const cat = card.getAttribute('data-cat') || '';
      const tags = (card.getAttribute('data-tags') || '').split('|');
      const matchCat = activeCat === 'all' || cat === activeCat;
      const matchTags = activeTags.size === 0 || Array.from(activeTags).every((t) => tags.includes(t));
      const show = matchCat && matchTags;
      card.hidden = !show;
      if (show) visible++;
    }

    if (emptyEl) emptyEl.hidden = visible > 0;
    if (resetBtn) resetBtn.hidden = activeCat === 'all' && activeTags.size === 0;
  }

  function syncTagButtons() {
    tagBtns.forEach((btn) => {
      const tag = btn.getAttribute('data-tag-filter') || '';
      const on = activeTags.has(tag);
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-cat') || 'all';
      catBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      render();
    });
  });

  tagBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tag = btn.getAttribute('data-tag-filter') || '';
      if (activeTags.has(tag)) activeTags.delete(tag);
      else activeTags.add(tag);
      syncTagButtons();
      render();
    });
  });

  cardTagBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tag = btn.getAttribute('data-chip-tag') || '';
      if (!tag) return;
      if (activeTags.has(tag)) activeTags.delete(tag);
      else activeTags.add(tag);
      syncTagButtons();
      render();
    });
  });

  if (selectRoot) {
    const trigger = selectRoot.querySelector<HTMLButtonElement>('[data-select-trigger]');
    const menu = selectRoot.querySelector<HTMLElement>('[data-select-menu]');
    const valLabel = selectRoot.querySelector<HTMLElement>('[data-select-value]');
    const options = Array.from(selectRoot.querySelectorAll<HTMLElement>('[role="option"]'));
    let focusIdx = Math.max(0, options.findIndex((o) => o.getAttribute('aria-selected') === 'true'));

    const setOpen = (open: boolean) => {
      if (!trigger || !menu) return;
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.hidden = !open;
      selectRoot.classList.toggle('open', open);
      if (open) {
        focusIdx = Math.max(0, options.findIndex((o) => o.getAttribute('aria-selected') === 'true'));
        options[focusIdx]?.focus();
      }
    };

    const choose = (opt: HTMLElement) => {
      const val = opt.getAttribute('data-value') || 'featured';
      sortMode = val;
      selectRoot.setAttribute('data-value', val);
      if (valLabel) valLabel.textContent = opt.querySelector('span')?.textContent || val;
      options.forEach((o) => {
        const sel = o === opt;
        o.setAttribute('aria-selected', sel ? 'true' : 'false');
        o.classList.toggle('selected', sel);
      });
      setOpen(false);
      trigger?.focus();
      render();
    };

    trigger?.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(menu?.hidden !== false);
    });

    trigger?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setOpen(true);
      }
    });

    options.forEach((opt, idx) => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        choose(opt);
      });
      opt.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          focusIdx = (idx + 1) % options.length;
          options[focusIdx]?.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          focusIdx = (idx - 1 + options.length) % options.length;
          options[focusIdx]?.focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          focusIdx = 0;
          options[0]?.focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          focusIdx = options.length - 1;
          options[focusIdx]?.focus();
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          choose(opt);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          setOpen(false);
          trigger?.focus();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (menu && !menu.hidden && !selectRoot.contains(e.target as Node)) {
        setOpen(false);
      }
    });
  }

  resetBtn?.addEventListener('click', () => {
    activeCat = 'all';
    activeTags.clear();
    catBtns.forEach((b) => {
      const on = b.getAttribute('data-cat') === 'all';
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    syncTagButtons();
    render();
  });
}

export function initProjectModal(): void {
  const modal = document.getElementById('project-modal');
  const dataEl = document.getElementById('projects-data');
  if (!modal || !dataEl) return;

  let list: ProjectRecord[] = [];
  try {
    list = JSON.parse(dataEl.textContent || '[]') as ProjectRecord[];
  } catch {
    return;
  }

  const ghLabel = dataEl.getAttribute('data-github-label') || 'GitHub';
  const paperLabel = dataEl.getAttribute('data-paper-label') || 'Research Paper';
  const starsLabel = dataEl.getAttribute('data-stars-label') || 'stars';

  const catEl = document.getElementById('pm-category');
  const dateEl = document.getElementById('pm-date');
  const starsEl = document.getElementById('pm-stars');
  const titleEl = document.getElementById('pm-title');
  const sumEl = document.getElementById('pm-summary');
  const detEl = document.getElementById('pm-details');
  const tagsEl = document.getElementById('pm-tags');
  const linksEl = document.getElementById('pm-links');
  const closeBtn = modal.querySelector<HTMLButtonElement>('[data-close-project]');
  let lastFocus: HTMLElement | null = null;

  function openProject(id: string) {
    const p = list.find((item) => item.id === id);
    if (!p) return;
    lastFocus = document.activeElement as HTMLElement | null;

    if (catEl) catEl.textContent = p.category;
    if (dateEl) dateEl.textContent = p.date;
    if (titleEl) titleEl.textContent = p.title;
    if (sumEl) sumEl.textContent = p.summary;

    const card = document.querySelector<HTMLElement>(`[data-project-card][data-id="${p.id}"]`);
    const stars = Number(card?.getAttribute('data-stars') || 0);
    if (starsEl) {
      if (stars > 0) {
        starsEl.textContent = `★ ${stars} ${starsLabel}`;
        starsEl.hidden = false;
      } else {
        starsEl.hidden = true;
      }
    }

    if (detEl) {
      detEl.innerHTML = '';
      p.details.forEach((line) => {
        const li = document.createElement('li');
        li.textContent = line;
        detEl.appendChild(li);
      });
    }

    if (tagsEl) {
      tagsEl.innerHTML = '';
      p.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'chip';
        span.textContent = tag;
        tagsEl.appendChild(span);
      });
    }

    if (linksEl) {
      linksEl.innerHTML = '';
      const gh = document.createElement('a');
      gh.className = 'btn btn-primary btn-sm';
      gh.href = p.links.github;
      gh.target = '_blank';
      gh.rel = 'noopener';
      gh.textContent = ghLabel;
      linksEl.appendChild(gh);

      if (p.links.paper) {
        const paper = document.createElement('a');
        paper.className = 'btn btn-ghost btn-sm';
        paper.href = p.links.paper;
        paper.target = '_blank';
        paper.rel = 'noopener';
        paper.textContent = paperLabel;
        linksEl.appendChild(paper);
      }
    }

    modal!.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function close() {
    modal!.hidden = true;
    document.body.style.overflow = '';
    lastFocus?.focus();
  }

  document.addEventListener('click', (e) => {
    const trigger = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-open-project]');
    if (trigger) {
      const id = trigger.getAttribute('data-open-project');
      if (id) openProject(id);
      return;
    }
    if (e.target === modal || (e.target as HTMLElement | null)?.closest('[data-close-project]')) {
      close();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });
}

export function initCommandPalette(onTierChange: (mode: TierOverride) => void): void {
  const palette = document.getElementById('cmd-palette');
  const input = document.getElementById('cmd-input') as HTMLInputElement | null;
  if (!palette || !input) return;

  const items = Array.from(palette.querySelectorAll<HTMLElement>('[data-cmd-item]'));
  const groups = Array.from(palette.querySelectorAll<HTMLElement>('.palette-group'));
  let activeIndex = 0;
  let lastFocus: HTMLElement | null = null;

  function syncTierBadges() {
    const current = getTierOverride();
    palette!.querySelectorAll<HTMLElement>('[data-tier-badge]').forEach((badge) => {
      const mode = badge.getAttribute('data-tier-badge');
      badge.textContent = mode === current ? 'active' : 'tier';
    });
  }

  function visibleItems(): HTMLElement[] {
    return items.filter((el) => !el.hidden);
  }

  function highlight(idx: number) {
    const vis = visibleItems();
    items.forEach((el) => el.classList.remove('active'));
    if (!vis.length) return;
    activeIndex = ((idx % vis.length) + vis.length) % vis.length;
    vis[activeIndex].classList.add('active');
    vis[activeIndex].scrollIntoView({ block: 'nearest' });
  }

  function filter() {
    const q = input!.value.trim().toLowerCase();
    items.forEach((el) => {
      const hay = `${el.textContent || ''} ${el.getAttribute('data-keywords') || ''}`.toLowerCase();
      el.hidden = Boolean(q && !hay.includes(q));
    });
    groups.forEach((g) => {
      const hasVisible = g.querySelector('[data-cmd-item]:not([hidden])') !== null;
      g.hidden = !hasVisible;
    });
    highlight(0);
  }

  function open() {
    lastFocus = document.activeElement as HTMLElement | null;
    syncTierBadges();
    input!.value = '';
    filter();
    palette!.hidden = false;
    document.body.style.overflow = 'hidden';
    input!.focus();
  }

  function close() {
    palette!.hidden = true;
    document.body.style.overflow = '';
    lastFocus?.focus();
  }

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('[data-open-palette]')) {
      open();
      return;
    }
    if (e.target === palette || target?.closest('[data-close-palette]')) {
      close();
      return;
    }
    const item = target?.closest<HTMLElement>('[data-cmd-item]');
    if (item) {
      const tierMode = item.getAttribute('data-set-tier') as TierOverride | null;
      if (tierMode) {
        setTierOverride(tierMode);
        onTierChange(tierMode);
        syncTierBadges();
        close();
        return;
      }
      if (item.hasAttribute('data-copy-url') || item.tagName === 'A') {
        close();
      }
    }
  });

  input.addEventListener('input', filter);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (palette.hidden) open();
      else close();
      return;
    }
    if (palette.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      highlight(activeIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      highlight(activeIndex - 1);
    } else if (e.key === 'Enter') {
      const vis = visibleItems();
      if (vis[activeIndex]) {
        e.preventDefault();
        vis[activeIndex].click();
      }
    }
  });
}

interface GithubStatsResponse {
  repos?: Record<string, { stars: number; forks: number; pushedAt: string }>;
}

export function initGithubHydration(): void {
  const starBadges = document.querySelectorAll<HTMLElement>('[data-repo-stars]');
  if (!starBadges.length) return;

  const CACHE_KEY = 'egraich-gh-stats';
  function apply(data: GithubStatsResponse) {
    const repos = data.repos;
    if (!repos) return;
    starBadges.forEach((badge) => {
      const repo = badge.getAttribute('data-repo-stars') || '';
      const info = repos[repo];
      if (!info) return;
      const countEl = badge.querySelector('[data-star-count]');
      if (countEl) countEl.textContent = String(info.stars);
      badge.hidden = false;
      const card = badge.closest<HTMLElement>('[data-project-card]');
      if (card) card.setAttribute('data-stars', String(info.stars));
    });
  }

  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as { ts: number; data: GithubStatsResponse };
      if (Date.now() - parsed.ts < 15 * 60 * 1000) {
        apply(parsed.data);
        return;
      }
    }
  } catch {}

  fetch('/api/github')
    .then((r) => (r.ok ? r.json() : null))
    .then((data: GithubStatsResponse | null) => {
      if (!data?.repos) return;
      apply(data);
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
      } catch {}
    })
    .catch(() => {});
}
