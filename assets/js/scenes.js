/**
 * One scrubbed timeline per picture. Each builder plays its picture from a
 * "before" to the finished frame drawn by scripts/render.mjs, so the end of
 * every timeline is exactly what reduced-motion and no-JS readers see.
 * Times are arbitrary units: the scroll maps the whole timeline onto the
 * sheet's held runway.
 */
const all = (root, sel) => [...root.querySelectorAll(sel)];

/** Recovery: a poison card blocks the lane, retries, is quarantined, then replayed and booked. */
function recover(section, tl, gsap) {
  const q = (sel) => section.querySelector(sel);
  const poison = q('.rc-poison');
  const bad = q('.rc-bad');
  const flow = all(section, '.rc-flow');
  const LANE = 90;

  tl
    // The line runs; the poison card reaches the junction and the trades behind it bunch up.
    .fromTo(poison, { x: -100, y: LANE }, { x: 256, y: LANE, duration: 1, ease: 'power1.out' }, 0)
    .fromTo(bad, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.7)
    .fromTo(flow, { x: (i) => -200 - i * 110, y: LANE, opacity: 1 }, { x: (i) => 160 - i * 94, duration: 1.2, ease: 'power1.out' }, 0.1)
    // Two retries: it loops back and fails again; the backlog presses closer.
    .fromTo(['.rc-retry', '.rc-retry-k'].map(q), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.1)
    .to(poison, { keyframes: [{ x: 210, y: 58, duration: 0.35 }, { x: 256, y: LANE, duration: 0.35 }, { x: 210, y: 58, duration: 0.35 }, { x: 256, y: LANE, duration: 0.35 }] }, 1.3)
    .to(flow, { x: (i) => 166 - i * 92, duration: 1.2 }, 1.3)
    // The junction opens: off to the error channel, into quarantine, alert raised.
    .fromTo([q('.rc-drop'), q('.rc-channel-k')], { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.8)
    .fromTo(q('.rc-tray'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, 2.9)
    .to(poison, { y: 250, duration: 0.6, ease: 'power2.in' }, 3.1)
    .fromTo(q('.rc-alert'), { opacity: 0, scale: 0.8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, 3.6)
    // The backlog clears: the waiting trades run through and book.
    .to(flow, { x: 560, opacity: 0, duration: 1, stagger: 0.18, ease: 'power1.in' }, 3.8)
    // Recover: repaired in the tray, replayed through the normal entry point, booked.
    .to(bad, { opacity: 0, duration: 0.4 }, 5)
    .fromTo([q('.rc-replay'), q('.rc-replay-k')], { opacity: 0 }, { opacity: 1, duration: 0.3 }, 5.1)
    .to(poison, { keyframes: [{ x: 20, y: 200, duration: 0.5 }, { x: -8, y: LANE, duration: 0.4 }, { x: 452, y: LANE, duration: 1, ease: 'power1.inOut' }] }, 5.4)
    .fromTo(q('.rc-booked'), { scale: 1, transformOrigin: '50% 50%' }, { keyframes: [{ scale: 1.12, duration: 0.15 }, { scale: 1, duration: 0.25 }] }, 7.3)
    .to({}, { duration: 0.3 });
}

export const SCENES = { recover };
