/**
 * Motion: picks a mode, loads GSAP only when it is needed, and builds or
 * tears down the scroll choreography.
 *
 *   pinned  a wide window (≥ 1024 × 600) and no reduced-motion preference.
 *           Sheets marked data-rise come up from below over the sheet before
 *           them, which holds and sinks into shade; their pictures are
 *           scrubbed by the scroll.
 *   none    everything else: phones, small windows, reduced motion, or GSAP
 *           failed to load. No timeline is created; every picture is already
 *           drawn in its finished state.
 *
 * Scrolling is never taken over: the page scrolls natively and the timelines
 * follow the scrollbar (scrub: true). The mode is re-evaluated on resize and
 * orientation change, and the ScrollTriggers are killed and rebuilt cleanly.
 */
import { buildPeel } from './overview.js';

const html = document.documentElement;
export const WIDE = '(min-width: 1024px) and (min-height: 600px)';
const STILL = '(prefers-reduced-motion: reduce)';

export const pickMode = () => (matchMedia(STILL).matches || !matchMedia(WIDE).matches ? 'none' : 'pinned');

let gsapLoading = null;
/** GSAP is vendored (the CSP allows same-origin scripts only) and fetched on first need. */
function loadGsap() {
  if (globalThis.gsap && globalThis.ScrollTrigger) return Promise.resolve();
  const add = (src) => new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.append(s);
  });
  gsapLoading ??= add('assets/vendor/gsap/gsap.min.js').then(() => add('assets/vendor/gsap/ScrollTrigger.min.js'));
  return gsapLoading;
}

let teardown = null;

async function apply() {
  const mode = pickMode();
  teardown?.();
  teardown = null;
  html.dataset.motion = mode;
  if (mode === 'none') return;
  try {
    await loadGsap();
  } catch {
    html.dataset.motion = 'none';
    return;
  }
  if (pickMode() !== mode) return; // the window changed while loading; the change handler rebuilds
  const { gsap, ScrollTrigger } = globalThis;
  gsap.registerPlugin(ScrollTrigger);
  teardown = buildPeel(document, gsap, ScrollTrigger);
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

export function startMotion() {
  apply();
  for (const q of [WIDE, STILL]) matchMedia(q).addEventListener('change', apply);
}
