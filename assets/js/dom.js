/** Tiny DOM helpers. */
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const on = (target, type, fn, options) => {
  target.addEventListener(type, fn, options);
  return () => target.removeEventListener(type, fn, options);
};
/** Run `fn` at most once per frame. */
export const perFrame = (fn) => {
  let queued = false;
  return (...args) => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; fn(...args); });
  };
};
export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
