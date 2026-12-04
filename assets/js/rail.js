/**
 * The rail follows the reader.
 *
 *   .rail.is-on          shown once the headline has mostly scrolled away (wide mode fades it in)
 *   .rail-item.is-here   the section being read; earlier ones are .is-past
 *   --progress           on each item: how far through its section (0–1);
 *                        on the rail: how far through the whole page (the narrow bar)
 *
 * Works the same with motion on or off: it only reads scroll positions.
 */
import { $, $$, on, perFrame, clamp } from './dom.js';

export function startRail() {
  const rail = $('.rail');
  const hero = $('.hero');
  if (!rail || !hero) return;
  const items = $$('.rail-item', rail)
    .map((link) => ({ link, section: document.getElementById(link.dataset.target) }))
    .filter((x) => x.section);
  if (!items.length) return;

  const update = () => {
    const vh = window.innerHeight;
    const line = vh * 0.35; // a section is "here" once its top passes this line
    rail.classList.toggle('is-on', hero.getBoundingClientRect().bottom < vh * 0.5);

    let here = -1;
    items.forEach(({ section }, i) => {
      if (section.getBoundingClientRect().top <= line) here = i;
    });
    items.forEach(({ link, section }, i) => {
      link.classList.toggle('is-here', i === here);
      link.classList.toggle('is-past', i < here);
      if (i === here) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      const r = section.getBoundingClientRect();
      const p = i < here ? 1 : i > here ? 0 : clamp((line - r.top) / Math.max(1, r.height));
      link.style.setProperty('--progress', p.toFixed(3));
    });

    const max = document.documentElement.scrollHeight - vh;
    rail.style.setProperty('--progress', max > 0 ? clamp(window.scrollY / max).toFixed(3) : '0');
  };

  const tick = perFrame(update);
  on(window, 'scroll', tick, { passive: true });
  on(window, 'resize', tick);
  update();
}
