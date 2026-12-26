/**
 * Site-wide client behaviour: header state, mobile menu, scroll animations.
 * Animations load lazily and only when the visitor has not asked for reduced motion.
 */
declare global {
  interface Window { __motionTimeout?: number }
}

/* ------------------------------------------------------------- header */
// The header hides while the visitor scrolls down and comes back when they scroll up. It never hides because of a
// scroll the visitor did not make themselves (anchor link, back/forward restore, direct load of #anchor), otherwise
// the space reserved for it above the target would be left empty and the page would appear to jump.
const header = document.querySelector<HTMLElement>('[data-header]');
let lastY = window.scrollY;
let pinnedUntil = 0;
function pinHeader(ms = 2500) {
  pinnedUntil = performance.now() + ms;
  header?.classList.remove('is-hidden');
}
function onScroll() {
  if (!header) return;
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 24);
  const delta = y - lastY;
  lastY = y;
  // The CES header stays visible: it carries the CES identification and, with the strip above it, the way back.
  if (header.hasAttribute('data-header-keep') || header.classList.contains('is-open') || performance.now() < pinnedUntil) { header.classList.remove('is-hidden'); return; }
  // A jump of more than a screen in one event is programmatic (restore, find-in-page), not a scroll gesture.
  if (Math.abs(delta) > window.innerHeight) return;
  if (delta > 4 && y > 480) header.classList.add('is-hidden');
  else if (delta < -4 || y < 480) header.classList.remove('is-hidden');
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('scrollend', () => { pinnedUntil = Math.min(pinnedUntil, performance.now() + 120); });
window.addEventListener('popstate', () => pinHeader());
onScroll();
header?.addEventListener('focusin', () => header.classList.remove('is-hidden'));


/* ------------------------------------------------------------- anchors */
// Lands #anchor links on the section heading, just below the sticky header.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function scrollOffset() {
  // Header height plus whatever sticks above it (the CES strip): the header's top inset in CSS.
  if (!header) return 92;
  const above = parseFloat(getComputedStyle(header).top) || 0;
  return Math.round(header.getBoundingClientRect().height + above + 16);
}
function syncOffset() { document.documentElement.style.setProperty('--scroll-offset', `${scrollOffset()}px`); }
if (header && 'ResizeObserver' in window) new ResizeObserver(syncOffset).observe(header);
syncOffset();

/** Element whose top should sit under the header: the section's heading (with its eyebrow) when the section has large top padding. */
function landingPoint(el: HTMLElement): HTMLElement {
  if (el.matches('h1, h2, h3, h4') || el.id === 'main') return el;
  const h = el.querySelector<HTMLElement>('h1, h2, h3');
  if (!h) return el;
  const gap = h.getBoundingClientRect().top - el.getBoundingClientRect().top;
  if (gap < 56) return el;
  const prev = h.previousElementSibling as HTMLElement | null;
  if (prev && prev.offsetHeight < 64 && h.getBoundingClientRect().top - prev.getBoundingClientRect().bottom < 40) return prev;
  return h;
}
function targetOf(hash: string) {
  if (!hash || hash === '#') return null;
  try { return document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return null; }
}
function scrollToTarget(el: HTMLElement, smooth: boolean) {
  pinHeader();
  const top = landingPoint(el).getBoundingClientRect().top + window.scrollY - scrollOffset();
  window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: smooth && !reduceMotion ? 'smooth' : 'auto' });
}
function focusTarget(el: HTMLElement) {
  if (!el.matches('a[href], button, input, select, textarea, [tabindex]')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
// In-page links: smooth scroll, history entry, focus moved for keyboard and screen reader users.
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a || a.target === '_blank' || a.origin !== location.origin || a.pathname !== location.pathname || a.search !== location.search) return;
  const el = targetOf(a.hash);
  if (!el) return;
  e.preventDefault();
  if (location.hash !== a.hash) history.pushState(null, '', a.hash);
  scrollToTarget(el, true);
  focusTarget(el);
});
// Direct load of a URL with #anchor: jump without animation, then correct once fonts and images have settled,
// unless the visitor has started scrolling. Back/forward navigation keeps the position the browser restores.
const navType = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type;
const initial = targetOf(location.hash);
const savedY = (history.state as { ruY?: number } | null)?.ruY;
// Back/forward without a saved position (WebKit may return an empty history.state) is treated like a direct load.
if (initial && (navType !== 'back_forward' || typeof savedY !== 'number')) {
  let userMoved = false;
  const stop = () => { userMoved = true; };
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((t) => window.addEventListener(t, stop, { once: true, passive: true }));
  const settle = () => { if (!userMoved) scrollToTarget(initial, false); };
  settle();
  document.fonts?.ready.then(settle);
  if (document.readyState === 'complete') settle(); else window.addEventListener('load', () => { settle(); setTimeout(settle, 400); }, { once: true });
}
// Back/forward: browsers restore the scroll position at different moments (WebKit before fonts and images have
// settled, which lands too low). The position is saved when leaving and re-applied once the page has settled.
// WebKit drops history.replaceState calls made during pagehide, so the position is also saved while scrolling
// (debounced, well under Safari's replaceState rate limit).
const saveY = () => { try { history.replaceState({ ...(history.state || {}), ruY: Math.round(window.scrollY) }, ''); } catch { /* ignore */ } };
let saveT = 0;
window.addEventListener('scroll', () => { clearTimeout(saveT); saveT = window.setTimeout(saveY, 250); }, { passive: true });
window.addEventListener('pagehide', saveY);
if (navType === 'back_forward' && typeof savedY === 'number') {
  let userMoved = false;
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((t) => window.addEventListener(t, () => { userMoved = true; }, { once: true, passive: true }));
  const restore = () => { if (!userMoved && Math.abs(window.scrollY - savedY) > 2) { pinHeader(); window.scrollTo({ top: savedY, behavior: 'auto' }); } };
  document.fonts?.ready.then(restore);
  if (document.readyState === 'complete') { restore(); setTimeout(restore, 300); }
  else window.addEventListener('load', () => { restore(); setTimeout(restore, 300); }, { once: true });
}
window.addEventListener('hashchange', () => { const el = targetOf(location.hash); if (el) scrollToTarget(el, false); });

/* ------------------------------------------------------- desktop dropdowns */
// Opening: hover (fine pointers only, in CSS), keyboard focus (:focus-visible, in CSS) or the chevron button.
const subToggles = [...document.querySelectorAll<HTMLButtonElement>('[data-subnav-toggle]')];
function closeSubnavs(except?: HTMLButtonElement) {
  subToggles.forEach((b) => { if (b !== except) b.setAttribute('aria-expanded', 'false'); });
}
subToggles.forEach((btn) => {
  const li = btn.closest<HTMLElement>('.has-sub');
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    closeSubnavs(btn);
    btn.setAttribute('aria-expanded', String(open));
    li?.classList.remove('is-closed');
  });
  li?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { btn.setAttribute('aria-expanded', 'false'); li.classList.add('is-closed'); btn.focus(); }
  });
  li?.addEventListener('mouseleave', () => { btn.setAttribute('aria-expanded', 'false'); li.classList.remove('is-closed'); });
  li?.addEventListener('focusout', (e) => { if (!li.contains(e.relatedTarget as Node)) { btn.setAttribute('aria-expanded', 'false'); li.classList.remove('is-closed'); } });
  // A link chosen in the panel closes it at once, so it is not left open while the next page loads.
  li?.querySelectorAll('.subnav a').forEach((a) => a.addEventListener('click', () => { btn.setAttribute('aria-expanded', 'false'); li.classList.add('is-closed'); (a as HTMLElement).blur(); }));
});
document.addEventListener('click', (e) => { if (!(e.target as HTMLElement).closest('.has-sub')) closeSubnavs(); });

/* -------------------------------------------------------- mobile menu */
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
const label = toggle?.querySelector<HTMLElement>('.menu-toggle__label');

function focusables(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter((el) => el.getClientRects().length > 0);
}
/** Places the panel exactly under the header, whose top moves with the CES banner above it. */
function placeMenu() {
  if (!menu || !header) return;
  menu.style.setProperty('--menu-top', `${Math.max(0, Math.round(header.getBoundingClientRect().bottom))}px`);
}
function setMenu(open: boolean, restoreFocus = false) {
  if (!toggle || !menu || !header) return;
  if (open) { header.classList.remove('is-hidden'); placeMenu(); }
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = !open;
  header.classList.toggle('is-open', open);
  document.documentElement.classList.toggle('menu-open', open);
  if (label) label.textContent = open ? label.dataset.labelClose || '' : label.dataset.labelOpen || '';
  if (open) focusables(menu)[0]?.focus({ preventScroll: true });
  else if (restoreFocus) toggle.focus({ preventScroll: true });
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
window.addEventListener('resize', () => { if (menu && !menu.hidden) placeMenu(); });
document.addEventListener('keydown', (e) => {
  if (!menu || menu.hidden || !toggle) return;
  if (e.key === 'Escape') { setMenu(false, true); return; }
  if (e.key === 'Tab') {
    const items = [toggle, ...focusables(menu)];
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
window.matchMedia('(min-width: 1200px)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });
// Back/forward cache: a page restored from history must not come back with a menu or a dropdown still open.
window.addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  setMenu(false);
  closeSubnavs();
  document.querySelectorAll('.has-sub.is-closed').forEach((li) => li.classList.remove('is-closed'));
  (document.activeElement as HTMLElement | null)?.blur?.();
});

/* ---------------------------------------------------------- animations */
const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealAllWithoutMotion() {
  root.classList.remove('motion');
}

async function initMotion() {
  if (reduce || !root.classList.contains('motion')) return;
  try {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
    gsap.registerPlugin(ScrollTrigger);
    if (window.__motionTimeout) clearTimeout(window.__motionTimeout);

    const inView = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 0.92;

    // Split headings: words rise
    document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
      if (el.closest('[data-hero]')) return;
      const words = el.querySelectorAll('.split-line > span');
      const tween = { y: 0, duration: 1.05, ease: 'expo.out', stagger: 0.045 };
      if (inView(el)) gsap.to(words, { ...tween, delay: 0.1 });
      else gsap.to(words, { ...tween, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });

    // Generic reveal, batched for performance
    const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]').filter((el) => !el.closest('[data-hero]'));
    const above = reveals.filter(inView);
    if (above.length) gsap.to(above, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.25 });
    ScrollTrigger.batch(reveals.filter((el) => !above.includes(el)), {
      start: 'top 90%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', stagger: 0.08 }),
    });

    // Image reveals
    gsap.utils.toArray<HTMLElement>('[data-reveal-img]').forEach((el) => {
      const cfg = { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' };
      if (inView(el)) gsap.to(el, cfg);
      else gsap.to(el, { ...cfg, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });

    // Light parallax on large images (desktop only)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax) || 6;
        const target = el.querySelector('img');
        if (!target) return;
        gsap.fromTo(target, { yPercent: -amount }, {
          yPercent: amount, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
      // Big figures drift
      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el) => {
        gsap.fromTo(el, { xPercent: -4 }, { xPercent: 4, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });

    // Diagrams: nodes appear in sequence
    document.querySelectorAll<HTMLElement>('[data-diagram]').forEach((fig) => {
      const nodes = fig.querySelectorAll('.node, .core, .flow');
      gsap.set(nodes, { opacity: 0 });
      gsap.to(nodes, {
        opacity: 1, duration: 0.6, stagger: 0.05, ease: 'power2.out',
        scrollTrigger: { trigger: fig, start: 'top 80%', once: true },
      });
    });

    // Sequence steps: progress line
    document.querySelectorAll<HTMLElement>('[data-progress]').forEach((el) => {
      gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: 'none', transformOrigin: 'left center', scrollTrigger: { trigger: el.parentElement, start: 'top 75%', end: 'bottom 55%', scrub: true } });
    });

    window.addEventListener('load', () => ScrollTrigger.refresh());
  } catch (err) {
    console.warn('Animations disabled', err);
    revealAllWithoutMotion();
  }
}

if ('requestIdleCallback' in window) (window as any).requestIdleCallback(initMotion, { timeout: 600 });
else setTimeout(initMotion, 120);

export {};
