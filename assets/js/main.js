/**
 * Boot: pick the reading mode. The site is always dark.
 *
 *   wide    ≥ 1024px wide: the rail floats at the right edge
 *   narrow  < 1024px: the rail is a slim progress bar across the top
 *
 * Motion (pinned vs none) is chosen and rebuilt by motion.js.
 */
import { on } from './dom.js';
import { startMotion } from './motion.js';
import { startRail } from './rail.js';

const html = document.documentElement;
const WIDE = matchMedia('(min-width: 1024px)');

function rail() {
  html.dataset.rail = WIDE.matches ? 'side' : 'bar';
}

rail();
on(WIDE, 'change', rail);
startMotion();
startRail();
