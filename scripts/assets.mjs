// Copies self-hosted fonts, their licences and the vendored GSAP files into
// assets/, and exports the portrait at 1x/2x as AVIF, WebP and JPEG.
// Run once after `npm install`, or after swapping the photo:
//   npm run assets -- /path/to/new-photo.jpeg
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const nm = (p) => new URL(`../node_modules/${p}`, import.meta.url);
const out = (p) => new URL(`../assets/${p}`, import.meta.url);

const copies = [
  ['@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2', 'fonts/instrument-serif-400.woff2'],
  ['@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2', 'fonts/archivo-variable.woff2'],
  ['@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2', 'fonts/jetbrains-mono-variable.woff2'],
  ['@fontsource/instrument-serif/LICENSE', 'fonts/InstrumentSerif-OFL.txt'],
  ['@fontsource-variable/archivo/LICENSE', 'fonts/Archivo-OFL.txt'],
  ['@fontsource-variable/jetbrains-mono/LICENSE', 'fonts/JetBrainsMono-OFL.txt'],
  ['gsap/dist/gsap.min.js', 'vendor/gsap/gsap.min.js'],
  ['gsap/dist/ScrollTrigger.min.js', 'vendor/gsap/ScrollTrigger.min.js'],
];
for (const [from, to] of copies) copyFileSync(nm(from), out(to));
const gsapVersion = JSON.parse(readFileSync(nm('gsap/package.json'))).version;
writeFileSync(out('vendor/gsap/VERSION'), `${gsapVersion}\n`);

const source = process.argv[2] ?? '/Users/santosh/Downloads/Santosh_Professional.jpeg';
if (existsSync(source)) {
  copyFileSync(source, out('img/portrait-source.jpeg'));
  // Displayed at 240 CSS px square; 2x is 480 (the source is 500px).
  for (const [scale, size] of [[1, 240], [2, 480]]) {
    const img = sharp(source).rotate().resize(size, size, { fit: 'cover', position: 'attention' });
    await img.clone().avif({ quality: 55 }).toFile(fileURLToPath(out(`img/portrait-${scale}x.avif`)));
    await img.clone().webp({ quality: 78 }).toFile(fileURLToPath(out(`img/portrait-${scale}x.webp`)));
    await img.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(fileURLToPath(out(`img/portrait-${scale}x.jpg`)));
  }
} else {
  console.warn(`portrait not found at ${source}; skipped`);
}
console.log(`assets ready (gsap ${gsapVersion})`);
