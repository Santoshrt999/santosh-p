# GSAP (vendored)

`gsap.min.js` and `ScrollTrigger.min.js` are the unmodified `dist/` files of the npm package `gsap` 3.13.0
(see `VERSION`). They are copied here, not loaded from a CDN, because the page's Content Security Policy
allows same-origin scripts only. `assets/js/motion.js` loads them on demand, and only in wide windows
without a reduced-motion preference; without them the page shows every picture finished and still.

GSAP is not covered by this repository's terms. It is Copyright GreenSock (Webflow), used under the
GSAP "Standard no charge license" linked from each file's header. Keep those headers.

To update: `npm i -D gsap@<version>`, run `npm run assets`, then update the version here and in
`THIRD_PARTY_NOTICES.md`.
