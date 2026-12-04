/**
 * Writes index.html from assets/js/content.js.
 *
 * The page has to read with JavaScript off, and every word has to live in
 * content.js. So the markup is generated here and committed. No framework,
 * no bundler: plain string templates.
 *
 *   npm run render                    write index.html
 *   node scripts/render.mjs --check   exit 1 if index.html is out of date
 *
 * Every picture is drawn in its finished state. Motion (later) only plays a
 * picture from a "before" to what is written here, so reduced-motion and
 * no-JS readers see the same finished pictures.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import * as C from '../assets/js/content.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isTodo = (s) => typeof s === 'string' && s.startsWith('TODO(');
const text = (s) => (isTodo(s) ? `<span class="todo">${esc(s)}</span>` : esc(s));
const svg = (cls, viewBox, inner, extra = '') =>
  `<svg class="pic-svg ${cls}" viewBox="${viewBox}" ${extra} focusable="false" aria-hidden="true">${inner}</svg>`;
const chip = (x, y, w, h, label, cls = '') =>
  `<g class="chip ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle">${esc(label)}</text></g>`;
const box = (x, y, w, h, label, cls = '', sub = '') =>
  `<g class="box ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>${sub ? `<text class="box-sub" x="${x + 14}" y="${y + 22}">${esc(sub)}</text>` : ''}<text class="box-label" x="${x + 14}" y="${y + (sub ? 52 : h / 2 + 6)}">${esc(label)}</text></g>`;
const arrow = (d, cls = '') => `<path class="wire ${cls}" d="${d}" marker-end="url(#arrow)"/>`;
// Each SVG gets its own marker id: ids must be unique on the page.
let markers = 0;
const defs = () => {
  markers += 1;
  return [`<defs><marker id="arrow-${markers}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow-head" d="M0 1 L9 5 L0 9"/></marker></defs>`, (s) => s.replaceAll('url(#arrow)', `url(#arrow-${markers})`)];
};
const withArrows = (cls, viewBox, inner) => {
  const [d, fix] = defs();
  return svg(cls, viewBox, fix(d + inner));
};

/* ───────────────────────── pictures ───────────────────────── */

function heroField() {
  // HTML rows at a fixed type size (not a scaled SVG), so the glowing rows
  // stay in the same place at every window size and never meet the headline.
  return C.field
    .map((line, i) => {
      const glow = C.fieldGlow.includes(i);
      return `<p class="field-line${glow ? ' is-glow' : ''}${i % 2 ? ' drift-r' : ' drift-l'}">${esc(`${line}      ${line}      ${line}      ${line}`)}</p>`;
    })
    .join('');
}

const pictures = {
  /** Trading: venues feed a topic, chains carry the trade to booking; the lifecycle below. */
  pipeline(p) {
    const venues = p.venues
      .map((v, i) => {
        const x = 30 + i * 150;
        return `${chip(x, 16, 130, 34, v, 'chip-strong')}<path class="feed" d="M${x + 65} 50 C ${x + 65} 80, 320 70, 320 104"/>`;
      })
      .join('');
    const sx = [30, 240, 450];
    const stages = p.stages.map((s, i) => box(sx[i], 182, 160, 74, s, 'is-lit box-display', `chain ${i + 1}`)).join('');
    const life = p.lifecycle.map((s, i) => chip(30 + i * 118, 326, 108, 30, s)).join('');
    return svg(
      'pipeline',
      '0 0 640 420',
      `${venues}
      ${chip(170, 104, 300, 38, p.topic, 'chip-accent')}
      <path class="wire" d="M320 142 V 160 H 110 V 182"/><path class="wire" d="M190 219 H 240"/><path class="wire" d="M400 219 H 450"/>
      ${stages}
      <text class="pic-label" x="30" y="312">trade lifecycle</text>${life}
      ${chip(30, 374, 150, 30, p.badge, 'chip-accent-2')}`,
    );
  },

  /** Redesign: today two messages wait on a thread to pair; in the redesign the first books to risk and is cached, and the second completes the pair. */
  single(p) {
    return withArrows(
      'single',
      '0 0 640 410',
      `<text class="pic-label" x="20" y="30">${esc(p.before)}</text>
      ${box(20, 50, 130, 44, p.message, 'is-dim')}${box(20, 120, 130, 44, p.message, 'is-dim')}
      <path class="wire is-dim" d="M150 72 C 190 72, 190 108, 230 108"/><path class="wire is-dim" d="M150 142 C 190 142, 190 108, 230 108"/>
      ${box(230, 84, 150, 48, p.wait, 'is-wait')}
      ${arrow('M380 108 H 446', 'is-dim')}
      ${chip(450, 90, 140, 36, p.book, 'is-dim')}
      <line class="divider" x1="20" y1="196" x2="620" y2="196"/>
      <text class="pic-label pic-label-accent" x="20" y="232">${esc(p.after)}</text>
      ${box(20, 248, 130, 40, p.first, 'is-lit')}
      ${arrow('M150 268 H 436', 'is-lit')}
      ${chip(440, 250, 170, 36, p.risk, 'chip-solid')}
      ${arrow('M110 288 C 110 320, 180 322, 226 322', 'is-lit')}
      <text class="rc-note" x="152" y="303">${esc(p.store)}</text>
      ${box(20, 340, 130, 40, p.second, 'is-lit')}
      ${arrow('M150 360 C 190 360, 190 352, 226 352', 'is-lit')}
      <text class="rc-note" x="158" y="396">${esc(p.lookup)}</text>
      ${box(230, 306, 170, 64, p.cache, 'is-cache box-display', p.cacheSub)}
      ${arrow('M400 338 H 436', 'is-lit')}
      ${chip(440, 320, 170, 36, p.paired, 'chip-accent')}`,
    );
  },

  /** Threading: three encodings, one key; the halves that split, snapped back onto one thread. */
  threads(p) {
    const inputs = p.inputs
      .map((s, i) => `${box(20, 20 + i * 44, 120, 32, s, 'box-mono')}<path class="wire" d="M140 ${36 + i * 44} C 170 ${36 + i * 44}, 170 80, 200 80"/>`)
      .join('');
    const laneY = (i) => 196 + i * 58;
    const lanes = p.lanes
      .map((l, i) => `<g class="lane${i === 1 ? ' is-ours' : ''}"><text x="20" y="${laneY(i) + 5}">${esc(l)}</text><line x1="110" y1="${laneY(i)}" x2="620" y2="${laneY(i)}"/></g>`)
      .join('');
    const card = (cls, x, y, label) => `<g class="lane-card ${cls}"><rect x="${x}" y="${y - 19}" width="118" height="38" rx="5"/><text x="${x + 12}" y="${y + 5}">${esc(label)}</text></g>`;
    // The chips share the row from x=110 to x=602, however many there are.
    const step = 492 / p.tests.length;
    const tests = p.tests.map((t, i) => chip(110 + i * step, 370, step - 10, 28, `✓ ${t}`, 'chip-accent')).join('');
    return svg(
      'threads',
      '0 0 640 410',
      `${inputs}
      ${box(200, 58, 160, 44, p.fn, 'box-mono is-lit')}
      <path class="wire" d="M360 80 H 400"/>
      ${chip(400, 62, 140, 36, p.key, 'chip-solid')}
      ${lanes}
      <path class="split" d="M170 ${laneY(1)} C 210 ${laneY(1)}, 210 ${laneY(0)}, 246 ${laneY(0)} M170 ${laneY(1)} C 210 ${laneY(1)}, 210 ${laneY(2)}, 246 ${laneY(2)}"/>
      ${card('is-ghost', 246, laneY(0), p.halves[0])}${card('is-ghost', 246, laneY(2), p.halves[1])}
      ${card('', 336, laneY(1), p.halves[0])}${card('', 466, laneY(1), p.halves[1])}
      <text class="pic-label" x="20" y="389">tests</text>${tests}`,
    );
  },

  /** Disputes: a customer's dispute passes an eligibility gate, becomes a case, and a batch settles it. */
  disputes(p) {
    const [customer, gate, kase, batch] = p.steps;
    return withArrows(
      'disputes',
      '0 0 640 360',
      `${box(20, 14, 250, 50, customer, 'is-lit')}
      ${arrow('M145 64 V 94')}
      ${box(20, 98, 250, 50, gate, '')}
      <path class="feed" d="M270 123 H 300"/>
      ${p.gate.map((g, i) => chip(300 + i * 160, 106, 150, 34, `✓ ${g}`, 'chip-accent')).join('')}
      ${arrow('M145 148 V 178')}
      ${box(20, 182, 250, 50, kase, '')}
      ${arrow('M145 232 V 262')}
      ${box(20, 266, 250, 50, batch, 'is-lit')}
      ${arrow('M270 291 C 320 291, 330 250, 380 250')}${arrow('M270 291 C 320 291, 330 326, 380 326')}
      ${chip(384, 232, 200, 36, p.outcomes[0], 'chip-solid')}
      ${chip(384, 308, 200, 36, p.outcomes[1], 'chip-accent-2')}`,
    );
  },

  /** Fraud · MasterCard: a batch job's steps deliver to the partner through a circuit breaker; a dashboard watches. */
  batch(p) {
    const sx = [20, 160, 300];
    const steps = p.steps.map((s, i) => box(sx[i], 70, 124, 56, s, i === 2 ? 'is-lit' : '')).join('');
    // Decorative bar heights: a picture of a dashboard, not data.
    const bars = [38, 62, 50, 80, 66, 92, 74, 100, 86, 70, 96, 110]
      .map((h, i) => `<rect class="bar" x="${36 + i * 48}" y="${370 - h}" width="28" height="${h}" rx="3"/>`)
      .join('');
    return withArrows(
      'batch',
      '0 0 640 390',
      `<text class="pic-mono" x="20" y="40">${esc(p.job)}</text>
      ${steps}
      <path class="wire" d="M144 98 H 160"/><path class="wire" d="M284 98 H 300"/>
      <path class="wire" d="M424 98 H 446"/>
      <g class="breaker"><circle cx="452" cy="98" r="4"/><path d="M452 98 L 480 82"/><circle cx="486" cy="98" r="4"/></g>
      <text class="pic-label" x="469" y="140" text-anchor="middle">${esc(p.breaker)}</text>
      ${arrow('M490 98 H 514')}
      ${chip(518, 78, 106, 40, p.partner, 'chip-solid')}
      ${box(160, 162, 124, 44, p.store, 'box-mono')}
      <path class="feed" d="M222 126 V 162"/>
      <line class="divider" x1="20" y1="236" x2="620" y2="236"/>
      <text class="pic-label" x="20" y="262">${esc(p.dash)}</text>
      ${bars}<line class="divider" x1="20" y1="370" x2="620" y2="370"/>`,
    );
  },

  /** Identity: a SOAP envelope becomes a REST resource behind two-way TLS; a trace waterfall below. */
  soap(p) {
    const spans = p.spans
      .map((s, i) => {
        const x = 150 + [0, 20, 60, 140, 240][i];
        const w = [460, 420, 150, 120, 180][i];
        return `<g class="span${i === 1 ? ' is-lit' : ''}"><text x="20" y="${233 + i * 34}">${esc(s)}</text><rect x="${x}" y="${220 + i * 34}" width="${w}" height="16" rx="3"/></g>`;
      })
      .join('');
    return withArrows(
      'soap',
      '0 0 640 400',
      `<g class="envelope is-dim"><rect x="20" y="30" width="170" height="110" rx="6"/><path d="M20 36 L105 92 L190 36"/><text x="105" y="128" text-anchor="middle">${esc(p.from)}</text></g>
      ${arrow('M200 85 H 286')}
      <g class="rest"><rect x="290" y="30" width="226" height="110" rx="6"/><text class="rest-k" x="310" y="70">${esc(p.to)}</text><text class="pic-mono" x="310" y="100">GET /identity/{id}</text><text class="pic-mono" x="310" y="124">POST /device/verify</text></g>
      <g class="lock" transform="translate(546 50)"><rect x="0" y="22" width="44" height="36" rx="5"/><path d="M8 22 V 12 a14 14 0 0 1 28 0 V 22"/></g>
      <text class="pic-label" x="568" y="134" text-anchor="middle">${esc(p.lock)}</text>
      <line class="divider" x1="20" y1="180" x2="620" y2="180"/>
      <text class="pic-label" x="20" y="206">${esc(p.trace)}</text>
      ${spans}`,
    );
  },

  /** Toolkit: two small code panes. */
  code(p) {
    const javaKw = /\b(public|return|long|true)\b/g;
    const sqlKw = /\b(SELECT|FROM|WHERE|ORDER BY|DESC)\b/g;
    const hl = (line, kw) =>
      esc(line)
        .replace(/(@\w+)/g, '<span class="tk-ann">$1</span>')
        .replace(kw, '<span class="tk-kw">$1</span>')
        .replace(/'(\w+)'/g, '<span class="tk-str">\'$1\'</span>');
    const pane = (file, lines, kw) =>
      `<div class="code-pane"><p class="code-file">${esc(file)}</p><pre><code>${lines.map((l) => hl(l, kw)).join('\n')}</code></pre></div>`;
    return `<div class="code-pic">${pane(p.javaFile, p.java, javaKw)}${pane(p.sqlFile, p.sql, sqlKw)}</div>`;
  },

  /** Claude Code: a terminal showing an investigation. */
  terminal(p) {
    const lines = p.lines.map((l) => `<span class="term-line term-${l.k}">${esc(l.t)}</span>`).join('');
    return `<div class="terminal"><p class="term-bar"><span></span><span></span><span></span><b>${esc(p.label)}</b></p><pre class="term-body"><code>${lines}</code></pre></div>`;
  },

  /**
   * Recovery: the finished frame. The repaired card has booked, the poison
   * tray is empty with its alert raised, and the retry, drop and replay paths
   * show what happened. scenes.js plays the story up to this frame.
   */
  conveyor(p) {
    const card = (cls, x, id, extra = '') =>
      `<g class="rc-card ${cls}" transform="translate(${x} 90)"><rect class="rc-face" width="88" height="40" rx="5"/>${extra}<text x="44" y="25" text-anchor="middle">${esc(id)}</text></g>`;
    const flow = p.flow.map((id, i) => card('rc-flow', 560, id)).join('');
    return withArrows(
      'conveyor',
      '0 0 640 400',
      `<text class="pic-label" x="20" y="60">${esc(p.lane)}</text>
      <line class="rc-lane" x1="20" y1="110" x2="620" y2="110"/>
      <path class="rc-chevrons" d="M120 104 l6 6 l-6 6 M140 104 l6 6 l-6 6 M160 104 l6 6 l-6 6"/>
      <path class="wire rc-retry" d="M340 88 C 340 34, 260 34, 260 88"/>
      <text class="rc-note rc-retry-k" x="300" y="30" text-anchor="middle">${esc(p.retry)}</text>
      <path class="wire rc-drop" d="M300 132 V 228"/>
      <text class="rc-note rc-channel-k" x="312" y="186">${esc(p.channel)}</text>
      <g class="rc-tray"><rect x="190" y="232" width="220" height="78" rx="8"/><text class="rc-tray-k" x="300" y="266" text-anchor="middle">${esc(p.tray)}</text><text class="rc-tray-s" x="300" y="290" text-anchor="middle">${esc(p.repo)}</text></g>
      ${chip(428, 254, 150, 34, p.alert, 'chip-accent-2 rc-alert')}
      <path class="wire rc-replay" d="M190 272 C 80 272, 36 220, 36 136"/>
      <text class="rc-note rc-replay-k" x="92" y="226">${esc(p.replay)}</text>
      ${flow}
      ${chip(548, 92, 76, 36, p.booked, 'chip-solid rc-booked')}
      ${card('rc-poison', 452, p.id, '<rect class="rc-bad" width="88" height="40" rx="5"/>')}
      ${chip(20, 344, 290, 34, p.classes[0], 'chip-accent')}
      ${chip(330, 344, 290, 34, p.classes[1], 'chip-accent-2')}`,
    );
  },

  /** Academics: the road from school to now. */
  timeline(p) {
    const stops = p.stops
      .map((s, i) => {
        const y = 30 + i * 56;
        const last = i === p.stops.length - 1;
        return `<g class="stop${last ? ' is-now' : ''}"><text class="stop-year" x="96" y="${y + 9}" text-anchor="end">${esc(s.year)}</text><circle cx="128" cy="${y}" r="${last ? 9 : 6}"/><text class="stop-label" x="156" y="${y + 7}">${esc(s.label)}</text></g>`;
      })
      .join('');
    return svg('timeline', '0 0 640 390', `<line class="spine" x1="128" y1="30" x2="128" y2="${30 + (p.stops.length - 1) * 56}"/>${stops}`);
  },
};

/* ───────────────────────── backgrounds ───────────────────────── */

/**
 * The Claude Code sheet's background: a constellation of nodes wired to
 * their nearest neighbours, denser on the picture's side, with pulses
 * travelling some of the wires. Seeded, so every render draws the same one.
 */
function aiBackground(flip) {
  let seed = 20261114;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
  const W = 1600;
  const H = 1000;
  const nodes = [];
  while (nodes.length < 96) {
    const x = rnd() * W;
    const y = rnd() * H;
    // Denser on the picture's half: keep most points there, fewer behind the words.
    const side = flip ? x / W : 1 - x / W;
    if (rnd() < 0.25 + side * 0.85) nodes.push({ x, y, r: 1.4 + rnd() * 2.6, hub: rnd() < 0.12 });
  }
  const edges = new Set();
  nodes.forEach((n, i) => {
    const near = nodes
      .map((m, j) => ({ j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, n.hub ? 5 : 2);
    for (const o of near) edges.add(i < o.j ? `${i}-${o.j}` : `${o.j}-${i}`);
  });
  const list = [...edges].map((e) => e.split('-').map(Number));
  const f = (v) => v.toFixed(1);
  const wires = list
    .map(([a, b], k) => {
      const A = nodes[a];
      const B = nodes[b];
      const pulse = k % 7 === 0;
      const delay = (k * 0.37) % 6;
      return `<path class="ai-wire${pulse ? ` ai-pulse ai-d${Math.round(delay)}` : ''}" d="M${f(A.x)} ${f(A.y)} L${f(B.x)} ${f(B.y)}"/>`;
    })
    .join('');
  const dots = nodes
    .map((n, i) => `<circle class="ai-node${n.hub ? ' is-hub' : ''}${i % 5 === 0 ? ' ai-twinkle' : ''}" cx="${f(n.x)}" cy="${f(n.y)}" r="${f(n.hub ? n.r + 2.5 : n.r)}"/>`)
    .join('');
  return `<div class="ai-bg${flip ? ' is-flip' : ''}" aria-hidden="true"><div class="ai-aurora"></div><svg class="ai-net" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" focusable="false">${wires}${dots}</svg></div>`;
}

const backgrounds = { ai: aiBackground };

/* ───────────────────────── sections ───────────────────────── */

const plate = (inner) => `<div class="plate"><div class="face">${inner}<div class="shade" aria-hidden="true"></div></div></div>`;
const stackList = (items) => (items?.length ? `<ul class="tech" aria-label="Technologies">${items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : '');
const kicker = (w) =>
  `<p class="ch-kicker"><span class="ch-num">${esc(w.numeral)}</span><span class="ch-name">${esc(w.name)}</span><span class="ch-when">${esc(w.when)}</span></p>`;

function workSheet(w) {
  if (w.repos) return githubSheet(w);
  const body = w.body.map((p) => `<p class="ch-body">${text(p)}</p>`).join('');
  const steps = w.steps?.length
    ? `<ol class="steps">${w.steps.map((st) => `<li><b>${esc(st.name)}</b> ${text(st.text)}</li>`).join('')}</ol>`
    : '';
  const notes = w.notes?.length
    ? `<h3 class="small-head">${esc(w.notesHeading)}</h3><ul class="pinboard">${w.notes
        .map((n) => `<li class="pin pin-${n.tag.replace(/\s+/g, '-')}"><span class="pin-tag">${esc(n.tag)}</span><b class="pin-name">${esc(n.name)}</b><span class="pin-text">${text(n.text)}</span></li>`)
        .join('')}</ul>`
    : '';
  const side = steps || notes;
  const todos = [w.status, w.todo].filter(Boolean).map((t) => `<p class="ch-todo">${text(t)}</p>`).join('');
  const links = w.projectLinks?.length
    ? `<p class="ch-links">${w.projectLinks.map((l) => `<a href="${esc(l.href)}" rel="noopener">${esc(l.name)}</a>`).join('<span aria-hidden="true"> · </span>')}</p>`
    : '';
  return `
<section class="sheet chapter" id="${w.id}" data-ground="${w.id}" data-scene="${w.id}"${w.layout ? ` data-layout="${w.layout}"` : ''}${w.rise ? ' data-rise' : ''} aria-labelledby="${w.id}-h">
  ${plate(`${backgrounds[w.id] ? backgrounds[w.id](w.layout === 'flip') : ''}<div class="sheet-inner${w.steps?.length || w.notes?.length ? ' has-steps' : ''}">
    <header class="ch-head">
      ${kicker(w)}
      <h2 class="ch-title" id="${w.id}-h">${text(w.title)}</h2>
    </header>
    <div class="ch-notes">${body}${side ? '' : `${stackList(w.stack)}<p class="ch-caption">${text(w.caption)}</p>${todos}${links}`}</div>
    <div class="ch-pic" aria-hidden="true"><div class="demo">${pictures[w.picture.type](w.picture)}</div></div>${
      side ? `<div class="ch-side">${steps}${notes}${stackList(w.stack)}<p class="ch-caption">${text(w.caption)}</p>${todos}${links}</div>` : ''
    }
  </div>`)}
</section>`;
}

function githubSheet(w) {
  const star = (n) => (n ? `<span class="repo-stars">★ ${n}<span class="visually-hidden"> stars</span></span>` : '');
  const repos = w.repos
    .map(
      (r) => `<li class="repo"><p class="repo-top"><a class="repo-name" href="${esc(r.href)}" rel="noopener">${esc(r.name)}</a>${star(r.stars)}</p><p class="repo-lang">${esc(r.lang)}</p><p class="repo-blurb">${text(r.blurb)}</p></li>`,
    )
    .join('');
  const early = w.early.items.map((r) => `<li><a href="${esc(r.href)}" rel="noopener">${esc(r.name)}</a>${star(r.stars)}</li>`).join('');
  return `
<section class="sheet chapter sheet-repos" id="${w.id}" data-ground="${w.id}" data-scene="${w.id}" aria-labelledby="${w.id}-h">
  ${plate(`<div class="sheet-inner repos-inner">
    <header class="ch-head">
      ${kicker(w)}
      <h2 class="ch-title" id="${w.id}-h">${text(w.title)}</h2>
      ${w.body.map((p) => `<p class="ch-body">${text(p)}</p>`).join('')}
    </header>
    <ul class="repos">${repos}</ul>
    <div class="early"><h3 class="small-head">${esc(w.early.heading)}</h3><ul class="early-list">${early}</ul></div>
  </div>`)}
</section>`;
}

function whoSheet() {
  const w = C.who;
  return `
<section class="sheet signal" id="${w.id}" data-ground="who" data-scene="who" aria-labelledby="who-h">
  ${plate(`<div class="sheet-inner who-inner">
    <picture class="who-photo">
      <source type="image/avif" srcset="assets/img/portrait-1x.avif 1x, assets/img/portrait-2x.avif 2x">
      <source type="image/webp" srcset="assets/img/portrait-1x.webp 1x, assets/img/portrait-2x.webp 2x">
      <img src="assets/img/portrait-1x.jpg" srcset="assets/img/portrait-2x.jpg 2x" width="240" height="240" alt="${esc(w.photoAlt)}" loading="lazy" decoding="async">
    </picture>
    <div class="who-text">
      <p class="ch-kicker"><span class="ch-name">${esc(w.name)}</span></p>
      <h2 class="ch-title" id="who-h">${text(w.title)}</h2>
      <ul class="who-lines">${w.lines.map((l) => `<li>${text(l)}</li>`).join('')}</ul>
      <p class="who-team">${text(w.team)}</p>
    </div>
  </div>`)}
</section>`;
}

function contactSection() {
  const c = C.contact;
  const links = C.links
    .map(
      (l) =>
        `<li class="contact-${l.id}${l.todo ? ' is-todo' : ''}"><span class="contact-k">${esc(l.label)}</span><a href="${esc(l.href)}"${l.download ? ' download' : ''}${l.href.startsWith('http') ? ' rel="me noopener"' : ''}>${text(l.text)}</a>${l.note ? `<span class="todo">${esc(l.note)}</span>` : ''}</li>`,
    )
    .join('');
  return `
<section class="end-section" id="${c.id}" data-ground="contact" aria-labelledby="contact-h">
  <div class="end-inner contact">
    <p class="ch-kicker"><span class="ch-name">${esc(c.name)}</span></p>
    <h2 class="contact-h" id="contact-h">${text(c.heading)}</h2>
    <p class="contact-body">${text(c.body)}</p>
    <ul class="contact-links">${links}</ul>
  </div>
</section>`;
}

function railNav() {
  const items = C.rail
    .map(
      (r) =>
        `<li><a class="rail-item" href="#${r.target}" data-target="${r.target}"><span class="rail-num">${r.numeral ? esc(r.numeral) : ''}</span><span class="rail-name">${esc(r.label)}</span><span class="rail-meter" aria-hidden="true"><span class="rail-fill"></span></span></a></li>`,
    )
    .join('');
  return `<nav class="rail" aria-label="Sections"><ol class="rail-list">${items}</ol><div class="rail-bar" aria-hidden="true"><span class="rail-bar-fill"></span></div></nav>`;
}

function heroCta() {
  const items = C.hero.cta
    .map((c, i) => {
      const l = C.links.find((x) => x.id === c.link);
      if (!l) throw new Error(`hero.cta: no link with id "${c.link}"`);
      const ext = l.href.startsWith('http') ? ' rel="me noopener"' : '';
      return `<li><a class="btn${i === 0 ? ' btn-primary' : ''}" href="${esc(l.href)}"${ext}>${esc(c.label)}</a></li>`;
    })
    .join('');
  return `<ul class="hero-cta" aria-label="Get in touch">${items}</ul>`;
}

/** Sharing, search and icons: the same block on every page. */
function headMeta(title, description, path = '') {
  const url = C.site.url + path;
  const image = C.site.url + C.site.shareImage;
  return `<link rel="canonical" href="${esc(url)}">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="assets/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<meta property="og:type" content="profile">
<meta property="og:site_name" content="${esc(C.site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(C.site.shareAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(image)}">
<meta name="twitter:image:alt" content="${esc(C.site.shareAlt)}">`;
}

/** Who this page is about, for search engines. A data block, so the CSP does not run it. */
function personData() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: C.site.name,
    jobTitle: C.site.jobTitle,
    worksFor: { '@type': 'Organization', name: C.site.employer },
    url: C.site.url,
    image: C.site.url + 'assets/img/portrait-2x.jpg',
    description: C.site.description,
    sameAs: C.links.filter((l) => l.href.startsWith('http')).map((l) => l.href),
  };
  return `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`;
}

/* ───────────────────────── page ───────────────────────── */

const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

const page = `<!doctype html>
<!-- Generated by scripts/render.mjs from assets/js/content.js. Edit content.js, then run \`npm run render\`. -->
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<title>${esc(C.site.pageTitle)}</title>
<meta name="description" content="${esc(C.site.description)}">
${headMeta(C.site.pageTitle, C.site.description)}
${personData()}
<meta name="theme-color" content="#f4f3f8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0d0c14" media="(prefers-color-scheme: dark)">
<meta name="color-scheme" content="light dark">
<link rel="preload" href="assets/fonts/instrument-serif-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/archivo-variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/explore.css">
<link rel="stylesheet" href="assets/css/scenes.css">
<link rel="stylesheet" href="assets/css/print.css" media="print">
<script src="assets/js/theme-init.js"></script>
<script type="module" src="assets/js/main.js"></script>
</head>
<body>
<a class="skip" href="#who">${esc(C.site.skip)}</a>
<button class="theme-toggle" type="button" aria-label="${esc(C.site.themeLabel.toLight)}" data-to-light="${esc(C.site.themeLabel.toLight)}" data-to-dark="${esc(C.site.themeLabel.toDark)}" hidden>
  <svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.55 1.55M17.15 17.15l1.55 1.55M5.3 18.7l1.55-1.55M17.15 6.85l1.55-1.55"/></svg>
  <svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z"/></svg>
</button>

<header class="hero" id="top" data-ground="hero">
  <div class="hero-field" aria-hidden="true">${heroField()}</div>
  <div class="hero-inner">
    <h1 class="hero-title">${text(C.hero.title)}</h1>
    <p class="hero-sign">${C.hero.sign.map(esc).join('<span class="dot" aria-hidden="true"> · </span>')}</p>
    <p class="hero-summary">${text(C.hero.summary)}</p>
    ${heroCta()}
    <p class="hero-scroll">${esc(C.hero.scroll)}</p>
  </div>
</header>

${railNav()}

<main class="film" id="film">
<div class="stack">${whoSheet()}${C.work.map(workSheet).join('')}
</div>
${contactSection()}
</main>

<footer class="foot" data-ground="contact">
  <p>${esc(C.site.synthetic)}</p>
  <p>${esc(C.footer.built)} <a href="THIRD_PARTY_NOTICES.md">${esc(C.footer.notices)}</a></p>
  <p>${esc(C.footer.rights)} <a href="LICENSE">${esc(C.footer.license)}</a></p>
</footer>
</body>
</html>
`;

/* Served by Cloudflare Pages (and GitHub Pages) for any unknown address, with a 404 status.
   Root-relative paths, because it is served at whatever address was asked for. */
const nf = C.notFound;
const notFoundPage = `<!doctype html>
<!-- Generated by scripts/render.mjs from assets/js/content.js. Edit content.js, then run \`npm run render\`. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="robots" content="noindex">
<title>${esc(nf.title)}</title>
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<meta name="color-scheme" content="light dark">
<link rel="stylesheet" href="/assets/css/tokens.css">
<link rel="stylesheet" href="/assets/css/explore.css">
<script src="/assets/js/theme-init.js"></script>
</head>
<body>
<main class="hero not-found" data-ground="hero">
  <div class="hero-inner">
    <h1 class="hero-title">${esc(nf.heading)}</h1>
    <p class="hero-summary">${esc(nf.body)}</p>
    <ul class="hero-cta"><li><a class="btn btn-primary" href="/">${esc(nf.back)}</a></li></ul>
  </div>
</main>
</body>
</html>
`;

const outputs = [
  [new URL('../index.html', import.meta.url), page, 'index.html'],
  [new URL('../404.html', import.meta.url), notFoundPage, '404.html'],
];
if (process.argv.includes('--check')) {
  let stale = false;
  for (const [file, html, name] of outputs) {
    let current = '';
    try { current = readFileSync(file, 'utf8'); } catch { /* missing */ }
    if (current !== html) { console.error(`${name} is out of date: run \`npm run render\``); stale = true; }
  }
  if (stale) process.exit(1);
  console.log('index.html and 404.html are up to date');
} else {
  for (const [file, html, name] of outputs) { writeFileSync(file, html); console.log(`wrote ${name}`); }
}
