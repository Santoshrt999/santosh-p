/**
 * Sheets that rise over one another (pinned mode only).
 *
 * A sheet marked data-rise ("the riser") comes up from below over the sheet
 * before it ("the held"). Layout, set by explore.css under
 * html[data-motion="pinned"] and sized here:
 *
 *   held    its section is one stage taller than its plate, and its plate is
 *           sticky, pinned by its bottom edge, so it holds still while the
 *           riser covers it. It sinks: scales to .94, moves down a little,
 *           and a shade deepens to .55.
 *   riser   it overlaps the held section by one stage, starts tilted 5° about
 *           its top-left corner, and lands flat as its top reaches the top of
 *           the window. Then its own plate holds for `PLAY` stages while its
 *           picture is scrubbed.
 *
 * The held plate is opaque and stays put until the riser fully covers it,
 * so at every scroll position one opaque sheet fills the window.
 */
import { SCENES } from './scenes.js';

/** How many stage heights a riser's picture plays across while it is held. */
const PLAY = 1.6;

export function buildPeel(doc, gsap, ScrollTrigger) {
  const pairs = [...doc.querySelectorAll('.sheet[data-rise]')]
    .map((riser) => ({ riser, held: riser.previousElementSibling }))
    .filter(({ held }) => held?.classList.contains('sheet'));
  if (!pairs.length) return () => {};

  const root = doc.documentElement;
  const plateOf = (section) => section.querySelector(':scope > .plate');

  /** Measure plates and size the runways. Runs before every ScrollTrigger refresh. */
  const measure = () => {
    const vh = window.innerHeight;
    root.style.setProperty('--stage-h', `${vh}px`);
    for (const { riser, held } of pairs) {
      for (const section of [held, riser]) {
        const h = plateOf(section).offsetHeight;
        section.style.setProperty('--plate-h', `${h}px`);
        // A plate taller than the window sticks by its bottom edge, so all of it has been read.
        section.style.setProperty('--stick-top', `${Math.min(0, vh - h)}px`);
      }
      riser.style.setProperty('--play', PLAY);
    }
  };

  for (const { riser, held } of pairs) {
    held.classList.add('is-held');
    riser.classList.add('is-riser');
  }
  measure();
  ScrollTrigger.addEventListener('refreshInit', measure);

  const ctx = gsap.context(() => {
    for (const { riser, held } of pairs) {
      const rise = { trigger: riser, start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true };
      // The riser: tilted at its leading corner, lands flat.
      gsap.fromTo(plateOf(riser), { rotation: 5, y: 70, transformOrigin: '0% 0%' }, { rotation: 0, y: 0, ease: 'none', scrollTrigger: rise });
      // The held: sinks into shade underneath.
      gsap.timeline({ scrollTrigger: { ...rise } })
        .fromTo(held.querySelector('.face'), { scale: 1, yPercent: 0, transformOrigin: '50% 0%' }, { scale: 0.94, yPercent: 2, ease: 'none' }, 0)
        .fromTo(held.querySelector('.shade'), { opacity: 0 }, { opacity: 0.55, ease: 'none' }, 0);

      // The riser's picture, scrubbed while its plate holds.
      const scene = SCENES[riser.dataset.scene];
      if (scene) {
        const at = () => riser.getBoundingClientRect().top + window.scrollY - parseFloat(riser.style.getPropertyValue('--stick-top') || 0);
        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: { trigger: riser, start: at, end: () => at() + PLAY * window.innerHeight, scrub: true, invalidateOnRefresh: true },
        });
        scene(riser, tl, gsap);
      }
    }
  });

  ScrollTrigger.refresh();

  return () => {
    ctx.revert();
    ScrollTrigger.removeEventListener('refreshInit', measure);
    root.style.removeProperty('--stage-h');
    for (const { riser, held } of pairs) {
      held.classList.remove('is-held');
      riser.classList.remove('is-riser');
      for (const s of [held, riser]) for (const v of ['--plate-h', '--stick-top', '--play']) s.style.removeProperty(v);
    }
  };
}
