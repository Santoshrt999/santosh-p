/**
 * Boot: theme toggle, then pick the reading mode.
 *
 *   wide    ≥ 1024px wide: the rail floats at the right edge
 *   narrow  < 1024px: the rail is a slim progress bar across the top
 *
 * Motion (pinned vs none) is chosen and rebuilt by motion.js.
 */
import { $, on } from './dom.js';
import { startMotion } from './motion.js';
import { startRail } from './rail.js';

const html = document.documentElement;
const WIDE = matchMedia('(min-width: 1024px)');
const DARK = matchMedia('(prefers-color-scheme: dark)');

function theme() {
  const button = $('.theme-toggle');
  const meta = [...document.querySelectorAll('meta[name="theme-color"]')];
  const current = () => html.dataset.theme ?? (DARK.matches ? 'dark' : 'light');
  const paint = () => {
    const t = current();
    // The button shows the sun in dark (it takes you to light) and the moon in light.
    button.dataset.showing = t;
    button.setAttribute('aria-label', t === 'dark' ? button.dataset.toLight : button.dataset.toDark);
    const color = getComputedStyle(document.body).backgroundColor;
    for (const m of meta) m.setAttribute('content', color);
  };
  button.hidden = false;
  on(button, 'click', () => {
    html.dataset.theme = current() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', html.dataset.theme); } catch { /* not saved */ }
    paint();
  });
  on(DARK, 'change', paint);
  paint();
}

function rail() {
  html.dataset.rail = WIDE.matches ? 'side' : 'bar';
}

theme();
rail();
on(WIDE, 'change', rail);
startMotion();
startRail();
