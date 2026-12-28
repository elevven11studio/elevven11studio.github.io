/**
 * Pictures for generate-year-posts.js. Every drawing is centred on 0,0 inside
 * a box about 960 wide and 560 tall, so one drawing serves the square post,
 * the story and the smaller promo card. `c` is the post's palette.
 */
const BLACK = 'Segoe UI Black, Segoe UI, Arial, sans-serif';

const R = (x, y, w, h, r, f, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${x2}/>`;
const Ci = (x, y, r, f, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`;
const El = (x, y, a, b, f, x2 = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${x2}/>`;
const P = (d, f, x2 = '') => `<path d="${d}" fill="${f}" ${x2}/>`;
const S = (d, col, w, x2 = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x2}/>`;
const T = (x, y, t, size, f, x2 = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${BLACK}" font-weight="900" font-size="${size}" fill="${f}" ${x2}>${t}</text>`;
const G = (x, y, rot, s, inner) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${inner}</g>`;

function star(x, y, r, f, n = 5, k = 0.45) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2, d = i % 2 ? r * k : r;
    pts.push((x + d * Math.cos(a)).toFixed(1) + ',' + (y + d * Math.sin(a)).toFixed(1));
  }
  return `<polygon points="${pts.join(' ')}" fill="${f}"/>`;
}
const heart = (x, y, s, f, rot = 0) => G(x, y, rot, s, P('M0 34 C-60 -6 -44 -48 -16 -44 C-4 -42 0 -30 0 -26 C0 -30 4 -42 16 -44 C44 -48 60 -6 0 34 Z', f));

function burst(x, y, r, cols, n = 14) {
  let o = '';
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n, f = cols[i % cols.length], k = i % 2 ? 0.78 : 1;
    const px = (d) => (x + Math.cos(a) * d).toFixed(1) + ' ' + (y + Math.sin(a) * d).toFixed(1);
    o += S(`M${px(r * 0.3)} L${px(r * 0.76 * k)}`, f, Math.max(4, r * 0.055));
    const [cx, cy] = px(r * k).split(' ');
    o += Ci(cx, cy, Math.max(3, r * 0.05), f);
  }
  return o;
}
// The dark shape and the bitten-out circle meet, so no background colour is needed.
const crescent = (x, y, r, f, rot = -25) => G(x, y, rot, r / 100, P('M34 -94 A100 100 0 1 0 34 94 A78 78 0 1 1 34 -94 Z', f));

function lantern(x, top, y, s, body, glow, trim) {
  return S(`M${x} ${top} V${y - 96 * s}`, trim, 4)
    + G(x, y, 0, s, Ci(0, -90, 10, 'none', `stroke="${trim}" stroke-width="6"`)
      + P('M-34 -56 Q0 -96 34 -56 Z', trim) + R(-44, -58, 88, 14, 5, trim)
      + P('M-40 -44 H40 L52 20 L30 66 H-30 L-52 20 Z', body)
      + P('M-24 -32 H24 L32 18 L18 52 H-18 L-32 18 Z', glow)
      + S('M0 -32 V52 M-32 18 H32', body, 6) + R(-36, 64, 72, 13, 5, trim) + P('M-12 77 H12 L0 100 Z', trim));
}
const dome = (x, base, r, f, tip) => P(`M${x - r} ${base} C${x - r * 1.25} ${base - r * 0.8} ${x - r * 0.35} ${base - r} ${x} ${base - r * 1.5} C${x + r * 0.35} ${base - r} ${x + r * 1.25} ${base - r * 0.8} ${x + r} ${base} Z`, f)
  + S(`M${x} ${base - r * 1.45} V${base - r * 1.72}`, tip, 6) + crescent(x, base - r * 1.72 - 16, 17, tip, -35);
const minaret = (x, base, h, f, tip) => R(x - 17, base - h, 34, h, 0, f) + R(x - 27, base - h * 0.72, 54, 15, 4, tip)
  + R(x - 27, base - h, 54, 13, 4, tip) + P(`M${x - 20} ${base - h} Q${x - 18} ${base - h - 40} ${x} ${base - h - 74} Q${x + 18} ${base - h - 40} ${x + 20} ${base - h} Z`, f)
  + Ci(x, base - h - 80, 7, tip);
const arch = (x, base, w, h, f) => P(`M${x - w} ${base} V${base - h * 0.55} Q${x - w} ${base - h * 0.85} ${x} ${base - h} Q${x + w} ${base - h * 0.85} ${x + w} ${base - h * 0.55} V${base} Z`, f);

function mosque(base, f, f2, tip, win) {
  return minaret(-300, base, 290, f2, tip) + minaret(300, base, 290, f2, tip)
    + dome(-165, base - 110, 72, f2, tip) + dome(165, base - 110, 72, f2, tip)
    + R(-245, base - 112, 490, 112, 0, f2) + R(-120, base - 150, 240, 150, 0, f) + dome(0, base - 150, 112, f, tip)
    + arch(0, base, 40, 112, win) + [-205, -160, 160, 205].map((x) => arch(x, base - 14, 14, 62, win)).join('');
}
const bunting = (y, w, cols, n = 11) => {
  const at = (i) => { const t = i / n, x = -w / 2 + w * t; return [x, y + 4 * 70 * t * (1 - t)]; };
  let o = S(`M${-w / 2} ${y} Q0 ${y + 140} ${w / 2} ${y}`, cols[0], 5);
  for (let i = 0; i < n; i++) {
    const [x1, y1] = at(i + 0.12), [x2, y2] = at(i + 0.88);
    o += P(`M${x1} ${y1} L${x2} ${y2} L${(x1 + x2) / 2} ${(y1 + y2) / 2 + 58} Z`, cols[i % cols.length]);
  }
  return o;
};
function flower(x, y, s, petal, eye, n = 6) {
  let o = '';
  for (let i = 0; i < n; i++) o += `<ellipse cx="0" cy="-30" rx="20" ry="30" fill="${petal}" transform="rotate(${(360 / n) * i})"/>`;
  return G(x, y, 10, s, o + Ci(0, 0, 17, eye));
}
const leaf = (x, y, rot, s, f) => G(x, y, rot, s, P('M0 0 Q34 -40 0 -100 Q-34 -40 0 0 Z', f));
function gift(x, y, w, h, box, rib, bow = true) {
  return R(x - w / 2, y - h, w, h, 8, box) + R(x - w * 0.09, y - h, w * 0.18, h, 0, rib)
    + R(x - w / 2 - 9, y - h - 4, w + 18, 34, 7, box, 'stroke="rgba(0,0,0,.16)" stroke-width="3"') + R(x - w * 0.09, y - h - 4, w * 0.18, 34, 0, rib)
    + (bow ? P(`M${x} ${y - h - 4} C${x - 80} ${y - h - 86} ${x - 104} ${y - h - 8} ${x} ${y - h - 4} C${x + 80} ${y - h - 86} ${x + 104} ${y - h - 8} ${x} ${y - h - 4} Z`, rib) + Ci(x, y - h - 8, 14, rib) : '');
}
const balloon = (x, y, s, f, ex, ey) => S(`M${x} ${y + 88 * s} Q${(x + ex) / 2 + 26} ${(y + ey) / 2} ${ex} ${ey}`, 'rgba(255,255,255,.55)', 4)
  + G(x, y, 0, s, El(0, 0, 62, 76, f) + P('M-12 88 L0 72 L12 88 Z', f) + El(-22, -28, 11, 20, '#fff', 'opacity=".45" transform="rotate(24 -22 -28)"'));
const bat = (x, y, s, f, rot = 0) => G(x, y, rot, s, P('M0 -14 L10 -26 L14 -8 Q46 -40 96 -22 Q78 -8 80 14 Q58 4 44 20 Q26 8 0 34 Q-26 8 -44 20 Q-58 4 -80 14 Q-78 -8 -96 -22 Q-46 -40 -14 -8 L-10 -26 Z', f));
function egg(x, y, s, f, a, b, kind, rot = 0) {
  const id = 'egg' + Math.round(x + 900) + kind;
  const deco = kind === 0 ? S('M-90 -20 L-60 10 L-30 -20 L0 10 L30 -20 L60 10 L90 -20', a, 13) + R(-90, 42, 180, 18, 0, b)
    : kind === 1 ? [[-34, -40], [30, -52], [0, 0], [-48, 34], [46, 30], [0, 66]].map(([p, q], i) => Ci(p, q, 14, i % 2 ? a : b)).join('')
      : R(-90, -44, 180, 22, 0, a) + R(-90, -4, 180, 12, 0, b) + R(-90, 28, 180, 26, 0, a);
  const d = 'M0 -104 C48 -104 78 -22 78 20 C78 66 42 94 0 94 C-42 94 -78 66 -78 20 C-78 -22 -48 -104 0 -104 Z';
  return G(x, y, rot, s, `<clipPath id="${id}"><path d="${d}"/></clipPath>` + P(d, f) + `<g clip-path="url(#${id})">${deco}</g>`);
}

/** A phone showing a small shop page. `rows` replaces the product grid with a list. */
function phone(c, title, o = {}) {
  let body = '';
  if (o.rows) {
    body = o.rows.map(([a, b], i) => R(-118, -98 + i * 58, 236, 48, 12, i % 2 ? '#f4f1ec' : c.tint)
      + `<text x="-102" y="${-67 + i * 58}" font-size="21" font-family="Segoe UI" font-weight="600" fill="#2a2530">${a}</text>`
      + `<text x="102" y="${-67 + i * 58}" text-anchor="end" font-size="21" font-family="Segoe UI" font-weight="700" fill="${c.deep}">${b}</text>`).join('');
  } else {
    body = [[-118, -98], [6, -98], [-118, 28], [6, 28]].map(([x, y], i) => R(x, y, 112, 112, 14, i % 3 ? '#f4f1ec' : c.tint)
      + G(x + 56, y + 45, 0, 0.8, (o.icons || [])[i] || '') + R(x + 12, y + 90, 54, 9, 4, '#2a2530', 'opacity=".28"')).join('');
  }
  return R(-160, -272, 320, 552, 46, 'rgba(0,0,0,.22)', 'transform="translate(14 18)"') + R(-160, -272, 320, 552, 46, '#17141f') + R(-144, -256, 288, 520, 34, '#fff')
    + P('M-144 -222 Q-144 -256 -110 -256 H110 Q144 -256 144 -222 V-116 H-144 Z', c.deep) + R(-40, -248, 80, 16, 8, '#17141f')
    + T(0, -164, title, o.size || 32, '#fff') + body
    + R(-118, 164, 236, 58, 29, '#1fa855') + `<text x="0" y="201" text-anchor="middle" font-size="22" font-family="Segoe UI" font-weight="700" fill="#fff">${o.cta || 'Order on WhatsApp'}</text>`;
}

const mini = {
  heart: (f) => heart(0, 4, 0.8, f), star: (f) => star(0, 0, 34, f), bag: (f) => R(-28, -18, 56, 50, 8, f) + S('M-14 -18 V-26 Q0 -46 14 -26 V-18', f, 6),
  gift: (f, r) => G(0, 32, 0, 0.5, gift(0, 0, 110, 100, f, r)), flower: (f, e) => flower(0, 0, 0.6, f, e),
  shirt: (f) => P('M-18 -34 L-44 -18 L-34 4 L-24 -2 V34 H24 V-2 L34 4 L44 -18 L18 -34 Q0 -18 -18 -34 Z', f),
  cake: (f, e) => R(-34, 0, 68, 32, 7, f) + R(-24, -20, 48, 22, 6, e) + R(-3, -38, 6, 18, 2, f),
  book: (f, e) => R(-28, -34, 56, 68, 6, f) + R(-16, -18, 32, 8, 3, e) + R(-16, -2, 22, 8, 3, e),
  tag: (f, e) => G(0, 0, -35, 1, P('M-36 -22 H18 L38 0 L18 22 H-36 Z', f) + Ci(16, 0, 6, e)),
};

const ART = {
  'nye-2026': (c) => burst(-370, -150, 110, [c.a, c.b]) + burst(375, -120, 125, [c.b, c.p]) + burst(-340, 170, 70, [c.p, c.a]) + burst(350, 190, 64, [c.a, c.b])
    + Ci(0, 0, 262, c.a) + Ci(0, 0, 236, c.p)
    + Array.from({ length: 12 }, (_, i) => `<rect x="-5" y="-214" width="10" height="${i % 3 ? 22 : 40}" rx="5" fill="${c.ink}" transform="rotate(${i * 30})"/>`).join('')
    + `<g transform="rotate(-2)">${R(-11, -124, 22, 140, 11, c.ink)}</g><g transform="rotate(-10)">${R(-7, -186, 14, 210, 7, c.b)}</g>` + Ci(0, 0, 20, c.ink) + Ci(0, 0, 8, c.a),

  'new-year': (c) => burst(-330, -150, 120, [c.a, c.p]) + burst(20, -190, 90, [c.b, c.a]) + burst(350, -140, 130, [c.d, c.p])
    + ['2', '0', '2', '7'].map((t, i) => G(-315 + i * 210, 170 + (i % 2 ? -18 : 0), [-5, 4, -3, 6][i], 1, T(10, 12, t, 360, 'rgba(0,0,0,.28)') + T(0, 0, t, 360, [c.p, c.a, c.b, c.d][i]))).join(''),

  valentine: (c) => heart(-380, -110, 1.3, c.a, -18) + heart(372, -160, 1.7, c.a, 16) + heart(-300, 150, 0.7, c.a, 12) + heart(410, 110, 0.9, c.a, -10) + heart(-215, -215, 0.8, c.p, 8) + heart(200, -225, 0.6, c.p, -14)
    + P('M-255 -10 L0 -190 L255 -10 V60 H-255 Z', c.deep) + R(-196, -170, 392, 290, 14, '#fff') + heart(0, -58, 2.1, c.b)
    + P('M-255 -10 L-20 135 L-255 235 Z', '#ffd5dc') + P('M255 -10 L20 135 L255 235 Z', '#ffd5dc') + P('M-255 235 L0 90 L255 235 Z', '#ffe7ea') + S('M-255 235 L0 90 L255 235', '#f7b8c4', 4),

  ramadan: (c) => crescent(0, -30, 205, c.a, -28) + star(92, -70, 46, c.p) + lantern(-350, -900, -60, 1.35, c.b, c.a, c.p) + lantern(350, -900, 10, 1.5, c.b, c.a, c.p) + lantern(-205, -900, 130, 0.85, c.b, c.a, c.p) + lantern(215, -900, -150, 0.8, c.b, c.a, c.p)
    + [[-440, 170], [440, -200], [-90, 230], [120, 205], [450, 190]].map(([x, y], i) => star(x, y, i % 2 ? 12 : 17, c.p, 4, 0.3)).join(''),

  mothers: (c) => [[-150, -60, -34], [150, -60, 34], [-70, -140, -14], [80, -140, 14], [-215, 10, -58], [215, 10, 58]].map(([x, y, r]) => leaf(x, y, r, 1.35, c.d)).join('')
    + S('M-110 -60 L0 200 M0 -110 L0 200 M110 -60 L0 200', c.d, 9)
    + flower(-150, -60, 1.55, c.a, c.p) + flower(150, -60, 1.55, c.b, c.a) + flower(0, -140, 1.8, c.p, c.a) + flower(-65, 25, 1.35, c.b, c.p) + flower(75, 25, 1.35, c.a, c.b)
    + P('M-190 70 Q0 130 190 70 L64 270 H-64 Z', c.deep) + P('M-190 70 Q-60 116 0 112 L-24 270 H-64 Z', 'rgba(255,255,255,.18)')
    + P('M0 190 C-110 110 -130 236 0 200 C110 110 130 236 0 190 Z', c.p) + Ci(0, 194, 17, c.a) + heart(-360, -90, 0.9, c.b, -12) + heart(360, -130, 1.1, c.a, 14) + heart(330, 140, 0.7, c.b, -8) + heart(-330, 140, 0.6, c.a, 10),

  women: (c) => {
    const who = (x, y, s, skin, top, wrap, tall) => G(x, y, 0, s, P('M-150 270 Q-146 110 -44 96 H44 Q146 110 150 270 Z', top) + R(-30, 40, 60, 84, 26, skin) + P('M-30 92 Q0 118 30 92 L30 74 H-30 Z', 'rgba(0,0,0,.18)')
      + El(0, -10, 66, 82, skin) + (tall
        ? P('M-74 -30 C-150 -150 -40 -190 0 -150 C40 -204 156 -150 74 -30 Q0 -78 -74 -30 Z', wrap) + S('M-60 -52 Q0 -96 62 -58 M-86 -96 Q-10 -130 84 -104', 'rgba(255,255,255,.4)', 7)
        : Ci(0, -64, 92, wrap) + Ci(-72, -20, 40, wrap) + Ci(72, -20, 40, wrap) + El(0, 6, 58, 70, skin)) + Ci(-66, 26, 9, c.p) + Ci(66, 26, 9, c.p));
    return Ci(0, 20, 268, c.tint, 'opacity=".5"') + who(-235, 30, 0.88, '#8a5535', c.b, c.p, true) + who(235, 30, 0.88, '#c48a62', c.d, '#2b1a1a', false) + who(0, 0, 1, '#6b3f28', c.a, c.deep, true);
  },

  'eid-al-fitr': (c) => bunting(-270, 1100, [c.p, c.a, c.b]) + crescent(-410, -40, 70, c.a) + star(-384, -54, 17, c.a) + mosque(270, c.p, c.tint, c.a, c.deep)
    + [[330, -90], [400, -20], [-430, 110], [420, 110]].map(([x, y], i) => star(x, y, 13 + (i % 2) * 6, c.a, 4, 0.3)).join(''),

  'good-friday': (c) => Ci(0, -20, 250, c.a, 'opacity=".22"') + Ci(0, -20, 185, c.a, 'opacity=".35"') + Ci(0, -20, 120, c.p, 'opacity=".75"')
    + P('M-900 300 Q-300 130 0 150 Q300 130 900 300 V330 H-900 Z', c.deep) + R(-16, -210, 32, 380, 4, c.ink2) + R(-112, -122, 224, 32, 4, c.ink2),

  easter: (c) => Ci(0, -10, 250, c.p, 'opacity=".55"') + egg(-205, 90, 1.35, c.a, '#fff', c.b, 0, -12) + egg(210, 90, 1.35, c.d, c.p, '#fff', 1, 12) + egg(0, 40, 1.8, c.b, '#fff', c.p, 2)
    + Array.from({ length: 37 }, (_, i) => P(`M${-460 + i * 25} 270 q${(i % 3) * 7 - 7} -${50 + (i * 37) % 42} ${(i % 5) * 6 - 12} -${64 + (i * 37) % 46} q10 40 16 ${64 + (i * 37) % 46} Z`, i % 2 ? '#3f9a5a' : '#57b571')).join('')
    + flower(-390, 175, 0.75, '#fff', c.a) + flower(385, 180, 0.85, '#fff', c.a) + flower(-105, 215, 0.55, c.p, c.b) + flower(110, 215, 0.55, '#fff', c.a)
    + R(-470, 262, 950, 12, 6, '#3f9a5a'),

  workers: (c) => G(0, 60, -42, 1.1, R(-24, -230, 48, 440, 18, '#8a5a36') + P('M-90 -320 H70 Q124 -316 140 -260 L70 -240 H-90 Z', c.ink2) + R(-100, -326, 40, 92, 8, c.ink2))
    + G(0, 60, 42, 1.1, R(-22, -220, 44, 430, 18, c.b) + P('M-66 -320 L-30 -286 V-240 L0 -222 L30 -240 V-286 L66 -320 Q96 -230 22 -188 H-22 Q-96 -230 -66 -320 Z', c.b))
    + P('M-190 40 C-190 -110 -100 -168 0 -168 C100 -168 190 -110 190 40 Z', c.a) + P('M-34 -176 Q0 -190 34 -176 V40 H-34 Z', c.p) + S('M-112 -96 Q-130 -40 -130 30 M112 -96 Q130 -40 130 30', 'rgba(0,0,0,.18)', 10) + R(-236, 26, 472, 46, 23, c.p)
    + star(-400, -60, 34, c.a) + star(400, -60, 26, c.p) + star(-400, 120, 20, c.p) + star(400, 110, 32, c.a),

  'eid-al-adha': (c) => crescent(300, -130, 92, c.a) + star(336, -146, 20, c.a) + `<g opacity=".34" transform="translate(-180 20) scale(.72)">${mosque(290, c.deep, c.deep, c.deep, c.bg2)}</g>`
    + P('M-900 300 Q-420 120 60 190 Q480 130 900 250 V340 H-900 Z', c.d)
    + G(70, 90, 0, 1.12, R(-84, 60, 22, 92, 10, '#2c2430') + R(-44, 66, 22, 92, 10, '#3b3140') + R(46, 66, 22, 92, 10, '#3b3140') + R(84, 60, 22, 92, 10, '#2c2430')
      + [[-90, 0, 56], [-50, -48, 58], [14, -62, 62], [76, -40, 58], [108, 14, 52], [60, 48, 56], [-10, 54, 60], [-66, 42, 54], [10, 0, 80]].map(([x, y, r]) => Ci(x, y, r, '#fffaf0')).join('')
      + El(-166, -44, 34, 14, '#2c2430', 'transform="rotate(-24 -166 -44)"') + El(-76, -58, 34, 14, '#2c2430', 'transform="rotate(28 -76 -58)"') + El(-122, -20, 44, 58, '#3b3140') + Ci(-122, -74, 34, '#fffaf0') + Ci(-96, -80, 24, '#fffaf0') + Ci(-148, -76, 24, '#fffaf0') + Ci(-138, -26, 7, '#fff') + Ci(-106, -26, 7, '#fff'))
    + [[-420, -190], [-60, -230], [440, 20], [-300, -110]].map(([x, y], i) => star(x, y, 12 + (i % 2) * 6, c.a, 4, 0.3)).join(''),

  children: (c) => balloon(-190, -70, 1.25, c.a, -60, 270) + balloon(30, -70, 1.25, c.d, -60, 270) + balloon(-80, -140, 1.4, c.b, -60, 270)
    + S('M300 40 Q250 130 330 180 T300 290', 'rgba(255,255,255,.6)', 4) + G(320, -100, 18, 1.1, P('M0 -140 L96 0 L0 150 L-96 0 Z', c.p) + P('M0 -140 L96 0 H0 Z', c.b) + P('M0 150 L-96 0 H0 Z', c.a) + S('M0 -140 V150 M-96 0 H96', c.deep, 5))
    + P('M276 150 l34 -14 l-2 34 Z M318 196 l34 -10 l-6 32 Z', c.a)
    + G(-370, 200, -6, 1, R(-62, -62, 124, 124, 16, c.b) + T(0, 32, 'A', 96, '#fff')) + G(-330, 74, 8, 0.86, R(-62, -62, 124, 124, 16, c.p) + T(0, 32, 'B', 96, c.deep)) + G(150, 206, 5, 0.95, R(-62, -62, 124, 124, 16, c.d) + T(0, 32, 'C', 96, '#fff')),

  democracy: (c) => star(-360, -80, 42, c.a) + star(360, -80, 42, c.a) + star(-420, 80, 22, '#fff') + star(420, 80, 22, '#fff')
    + G(0, -110, -5, 1, R(-120, -150, 240, 250, 12, '#fff') + R(-84, -116, 62, 62, 10, 'none', `stroke="${c.deep}" stroke-width="9"`) + S('M-72 -86 L-56 -68 L-20 -118', c.d, 15) + R(0, -108, 84, 14, 7, '#cfd6d0') + R(0, -80, 56, 14, 7, '#cfd6d0') + R(-84, -24, 168, 14, 7, '#cfd6d0'))
    + P('M-250 -10 H250 L286 40 H-286 Z', c.deep) + R(-150, 8, 300, 16, 8, '#0b1c12') + R(-270, 38, 540, 232, 16, c.p) + R(-270, 38, 180, 232, 16, c.d) + R(90, 38, 180, 232, 16, c.d) + R(-120, 38, 30, 232, 0, c.d) + R(90, 38, 30, 232, 0, c.d) + T(0, 178, 'VOTE', 62, c.deep),

  fathers: (c) => R(-245, -200, 490, 470, 34, c.p) + P('M-245 -166 Q-245 -200 -210 -200 H210 Q245 -200 245 -166 V-60 L0 -40 L-245 -60 Z', 'rgba(0,0,0,.05)')
    + P('M-40 -176 H40 L58 -112 L34 -84 H-34 L-58 -112 Z', c.b) + P('M-34 -84 H34 L72 178 L0 246 L-72 178 Z', c.b) + `<clipPath id="tie"><path d="M-34 -84 H34 L72 178 L0 246 L-72 178 Z"/></clipPath><g clip-path="url(#tie)">${[0, 1, 2, 3, 4, 5].map((i) => S(`M-100 ${-30 + i * 62} L100 ${-90 + i * 62}`, c.a, 14)).join('')}</g>`
    + P('M0 -160 L-150 -232 L-196 -160 L-78 -64 Z', '#fff', 'stroke="rgba(0,0,0,.12)" stroke-width="4"') + P('M0 -160 L150 -232 L196 -160 L78 -64 Z', '#fff', 'stroke="rgba(0,0,0,.12)" stroke-width="4"')
    + R(112, 10, 92, 96, 10, 'none', 'stroke="rgba(0,0,0,.14)" stroke-width="5"') + heart(158, 52, 0.55, c.b) + star(-370, -60, 34, c.a) + star(370, 60, 40, c.a) + star(-350, 150, 20, c.p) + star(352, -150, 22, c.p),

  maulud: (c) => Ci(0, 20, 262, c.a, 'opacity=".18"') + lantern(-410, -900, -90, 0.95, c.a, c.p, c.a) + lantern(410, -900, -60, 1.05, c.a, c.p, c.a) + mosque(270, c.b, c.tint, c.a, c.deep) + star(-190, -190, 14, c.p, 4, 0.3) + star(205, -210, 18, c.p, 4, 0.3),

  independence: (c) => burst(-370, -140, 110, [c.a, '#fff']) + burst(385, -160, 92, ['#fff', c.a]) + burst(395, 130, 70, [c.a, c.b])
    + R(-262, -262, 18, 540, 9, c.a) + Ci(-253, -266, 18, c.a)
    + `<clipPath id="flag"><path d="M-244 -232 C-120 -290 -20 -170 100 -214 C180 -244 240 -230 290 -210 V112 C240 92 180 78 100 108 C-20 152 -120 32 -244 90 Z"/></clipPath><g clip-path="url(#flag)">${R(-250, -300, 550, 480, 0, '#fff')}${R(-250, -300, 184, 480, 0, '#0a9150')}${R(112, -300, 184, 480, 0, '#0a9150')}${P('M-120 -300 Q-60 -60 -120 200 H-40 Q10 -60 -40 -300 Z', 'rgba(0,0,0,.07)')}${P('M90 -300 Q150 -60 90 200 H170 Q220 -60 170 -300 Z', 'rgba(0,0,0,.07)')}</g>`
    + T(23, 6, '67', 140, '#0a9150'),

  halloween: (c) => Ci(190, -90, 170, c.p, 'opacity=".92"') + bat(-330, -170, 1.35, c.ink2, -10) + bat(300, -190, 1, c.ink2, 12) + bat(-130, -235, 0.7, c.ink2, 6) + bat(400, 20, 0.7, c.ink2, -8)
    + P('M-20 -120 Q-30 -190 34 -206 L46 -176 Q18 -160 26 -116 Z', '#4a7a3a') + El(-120, 70, 118, 160, '#e8690f') + El(120, 70, 118, 160, '#e8690f') + El(-62, 70, 112, 172, '#f57f1f') + El(62, 70, 112, 172, '#f57f1f') + El(0, 70, 82, 178, '#ff9434')
    + P('M-140 40 L-92 -26 L-46 40 Z M140 40 L92 -26 L46 40 Z M-16 78 L0 50 L16 78 Z', c.glow) + P('M-150 110 Q0 160 150 110 Q120 214 0 214 Q-120 214 -150 110 Z', c.glow) + R(-62, 118, 38, 34, 4, '#f57f1f') + R(30, 118, 38, 34, 4, '#f57f1f') + R(-20, 184, 40, 32, 4, '#ff9434')
    + El(0, 254, 300, 14, 'rgba(0,0,0,.25)'),

  christmas: (c) => Array.from({ length: 30 }, (_, i) => Ci(-470 + (i * 197) % 940, -270 + (i * 131) % 470, 5 + (i % 4) * 2, '#fff', 'opacity=".75"')).join('')
    + P('M-900 300 Q-300 180 0 220 Q300 180 900 300 V340 H-900 Z', '#fff') + R(-26, 180, 52, 66, 6, '#7a4a2b')
    + P('M0 -40 L188 200 H-188 Z', c.d) + P('M0 -140 L152 84 H-152 Z', '#2f9a5c') + P('M0 -232 L112 -30 H-112 Z', '#43b572') + S('M-92 -44 Q0 6 96 -40 M-128 70 Q0 128 130 72 M-160 184 Q0 234 162 184', c.a, 8)
    + [[-50, -66, c.b], [44, -84, c.p], [-70, 44, c.a], [60, 34, c.b], [0, -8, c.a], [-104, 158, c.b], [-10, 146, c.p], [100, 152, c.a], [48, 98, c.b]].map(([x, y, f]) => Ci(x, y, 15, f)).join('') + star(0, -236, 46, c.a)
    + gift(-290, 262, 150, 118, c.b, c.a) + gift(280, 262, 176, 92, c.a, c.b) + gift(-160, 272, 92, 74, c.d, '#fff'),

  boxing: (c) => gift(0, 262, 420, 170, c.a, c.b, false) + gift(-30, 88, 310, 150, c.b, c.p, false) + gift(24, -66, 214, 122, c.d, c.a) + [[-360, -90], [340, -130], [-330, 110], [360, 70], [-180, -200], [250, -230]].map(([x, y], i) => star(x, y, 16 + (i % 3) * 8, [c.p, c.a, c.b][i % 3])).join('')
    + S('M-420 40 q40 -40 0 -80 t0 -80 M430 210 q-40 -40 0 -80 t0 -80', c.p, 8),

  'nye-2027': (c) => burst(-350, -130, 130, [c.a, c.p]) + burst(360, -150, 115, [c.b, c.a]) + burst(370, 160, 74, [c.p, c.b]) + burst(-365, 170, 74, [c.b, c.p])
    + R(-200, -212, 400, 450, 30, 'rgba(0,0,0,.25)', 'transform="translate(14 16)"') + R(-200, -212, 400, 450, 30, '#fff') + P('M-200 -182 Q-200 -212 -170 -212 H170 Q200 -212 200 -182 V-90 H-200 Z', c.b) + T(0, -128, 'DECEMBER', 54, '#fff')
    + R(-128, -248, 24, 74, 12, c.ink2) + R(104, -248, 24, 74, 12, c.ink2) + T(0, 150, '31', 250, c.deep) + P('M200 238 L110 238 L200 148 Z', c.a),

  // Get-ready promos: a phone with the season on its screen.
  'p-new-year': (c) => burst(-250, -60, 80, [c.a, c.p]) + burst(238, 120, 66, [c.b, c.a]) + phone(c, 'Your shop', { icons: [mini.bag(c.b), mini.star(c.a), mini.shirt(c.deep), mini.cake(c.b, c.a)] }),
  'p-ramadan': (c) => crescent(-255, -120, 74, c.a) + lantern(245, -95, 20, 0.9, c.b, c.a, c.p) + phone(c, 'Ramadan hours', { size: 29, rows: [['Mon to Thu', '9 to 5'], ['Friday', '9 to 12'], ['Saturday', '10 to 5'], ['Sunday', 'Closed']], cta: 'Message us' }),
  'p-valentine': (c) => heart(-250, -140, 1.4, c.a, -14) + heart(238, 90, 1.3, c.a, 14) + heart(-240, 170, 0.8, c.p, 10) + phone(c, 'Valentine gifts', { size: 29, icons: [mini.flower(c.b, c.a), mini.heart(c.b), mini.gift(c.deep, c.a), mini.cake(c.b, c.a)] }),
  'p-mothers': (c) => flower(-250, -130, 1.3, c.a, c.p) + flower(238, 110, 1.1, c.b, c.a) + flower(-240, 180, 0.8, c.p, c.a) + phone(c, 'For Mum', { icons: [mini.flower(c.b, c.a), mini.cake(c.deep, c.a), mini.bag(c.b), mini.gift(c.deep, c.a)] }),
  'p-eid': (c) => crescent(-254, -130, 78, c.a) + star(238, -80, 36, c.a) + star(232, 140, 24, c.p) + phone(c, 'Eid orders', { icons: [mini.shirt(c.deep), mini.cake(c.b, c.a), mini.bag(c.b), mini.gift(c.deep, c.a)] }),
  'p-school': (c) => G(-252, -6, -8, .9, R(-62, -80, 124, 170, 34, c.b) + S('M-24 -82 Q0 -124 24 -82', c.b, 12) + R(-44, 4, 88, 66, 14, c.a) + R(-44, -44, 88, 14, 7, 'rgba(0,0,0,.2)')) + G(236, -60, 14, .95, R(-13, -110, 26, 190, 0, c.a) + P('M-13 80 H13 L0 112 Z', '#f2d3a8') + R(-13, -128, 26, 24, 6, c.b)) + phone(c, 'Admissions', { rows: [['Term starts', 'Sept'], ['Classes', 'KG to SS3'], ['School fees', 'See list'], ['Visit us', 'Map']], cta: 'Ask on WhatsApp' }),
  'p-black-friday': (c) => G(-256, -100, -14, 1.5, mini.tag(c.a, c.bg)) + G(240, 120, 16, 1.4, mini.tag(c.b, c.bg)) + star(236, -160, 28, c.p) + phone(c, 'Black Friday', { icons: [mini.shirt(c.deep), mini.tag(c.b, '#fff'), mini.bag(c.b), mini.gift(c.deep, c.a)] }),
  'p-christmas': (c) => gift(-252, 40, 116, 92, c.b, c.a) + star(236, -130, 40, c.a) + gift(238, 236, 84, 104, c.d, '#fff') + phone(c, 'Christmas', { icons: [mini.cake(c.b, c.a), mini.gift(c.deep, c.a), mini.star(c.a), mini.shirt(c.b)] }),
};

module.exports = { ART, R, Ci, El, P, S, T, G, star, heart, burst };
