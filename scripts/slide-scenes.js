/**
 * Illustrations for the slider images, drawn as SVG in a 540x535 panel.
 * generate-slides.js looks them up by the slugified step, question or channel
 * title, so a slide can move without losing its picture.
 */

const brandMark = require('./brand-mark');

const INK = '#0b0a10', PAPER = '#fffdf8', LINE = '#e4ded3', SOFT = '#cfc8bb', TEXT = '#4c463e';
const GREEN = '#16a34a', MINT = '#86efac', PALE = '#dcfce7', GOLD = '#f0c866', CORAL = '#ff8a5c', SKY = '#7cc4f8';

const box = (x, y, w, h, r, fill, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const text = (x, y, size, s, fill = INK, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="700" ${extra}>${s}</text>`;
const mid = 'text-anchor="middle"';
/** A raised sheet: soft offset shadow, then the surface. */
const sheet = (x, y, w, h, r = 18, fill = PAPER) =>
  box(x + 8, y + 12, w, h, r, INK, 'opacity="0.22"') + box(x, y, w, h, r, fill);
const tick = (x, y, r, fill = GREEN, mark = '#fff') => dot(x, y, r, fill)
  + `<path d="M${x - r * 0.45} ${y + r * 0.02}l${r * 0.32} ${r * 0.34}l${r * 0.6} ${-r * 0.7}" fill="none" stroke="${mark}" stroke-width="${r * 0.24}" stroke-linecap="round" stroke-linejoin="round"/>`;
const turn = (deg, x, y, s) => `<g transform="rotate(${deg} ${x} ${y})">${s}</g>`;

/** A landscape photo: sky, sun, two hills. */
const photo = (x, y, w, h, r = 10) => box(x, y, w, h, r, SKY)
  + dot(x + w * 0.76, y + h * 0.3, h * 0.13, GOLD)
  + `<path d="M${x} ${y + h - r}V${y + h * 0.75}L${x + w * 0.32} ${y + h * 0.4}L${x + w * 0.62} ${y + h * 0.8}L${x + w * 0.76} ${y + h * 0.62}L${x + w} ${y + h * 0.88}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}Z" fill="${GREEN}"/>`;

const browser = (x, y, w, h, inner = '') => sheet(x, y, w, h)
  + `<path d="M${x} ${y + 44}V${y + 18}Q${x} ${y} ${x + 18} ${y}H${x + w - 18}Q${x + w} ${y} ${x + w} ${y + 18}V${y + 44}Z" fill="${INK}"/>`
  + dot(x + 24, y + 22, 7, '#ff5f57') + dot(x + 46, y + 22, 7, '#febc2e') + dot(x + 68, y + 22, 7, '#28c840')
  + inner;

/** The finished website the later steps keep coming back to. */
const site = (x, y, w, h) => browser(x, y, w, h,
  dot(x + 38, y + 76, 13, CORAL) + box(x + w - 132, y + 71, 44, 10, 5, SOFT) + box(x + w - 74, y + 71, 44, 10, 5, SOFT)
  + photo(x + 24, y + 102, w - 48, h * 0.38, 12)
  + box(x + 24, y + h * 0.38 + 122, w * 0.5, 18, 9, INK) + box(x + 24, y + h * 0.38 + 152, w * 0.7, 11, 5, SOFT)
  + box(x + 24, y + h * 0.38 + 178, w * 0.3, 34, 17, GREEN));

const bubble = (x, y, w, s, fill, ink, tail = 'left') => {
  const tx = tail === 'left' ? x + 26 : x + w - 50;
  return box(x + 6, y + 9, w, 68, 22, INK, 'opacity="0.2"')
    + `<path d="M${tx} ${y + 60}h26l${tail === 'left' ? -28 : 30} 32z" fill="${fill}"/>`
    + box(x, y, w, 68, 22, fill) + text(x + w / 2, y + 44, 26, s, ink, mid);
};

const person = (x, y, r, skin, shirt) => dot(x, y, r, PAPER)
  + `<path d="M${x - r * 0.62} ${y + r * 0.72}a${r * 0.62} ${r * 0.62} 0 0 1 ${r * 1.24} 0a${r} ${r} 0 0 1 ${-r * 1.24} 0z" fill="${shirt}"/>`
  + dot(x, y - r * 0.18, r * 0.36, skin);

const phone = (x, y, w, h, inner) => box(x + 8, y + 12, w, h, 34, INK, 'opacity="0.22"')
  + box(x, y, w, h, 34, INK) + box(x + 10, y + 10, w - 20, h - 20, 26, PAPER) + box(x + w / 2 - 30, y + 20, 60, 10, 5, INK) + inner;

const pack = (x, y, w, h, name, on) => sheet(x, y, w, h, 20, on ? INK : PAPER)
  + text(x + w / 2, y + 50, 28, name, on ? '#fff' : INK, mid)
  + [0, 1, 2, 3].slice(0, on ? 4 : 3).map((i) => dot(x + 32, y + 92 + i * 36, 8, on ? MINT : GREEN)
    + box(x + 50, y + 87 + i * 36, w - 78 - (i % 2) * 20, 10, 5, on ? '#4b4754' : SOFT)).join('')
  + box(x + 22, y + h - 60, w - 44, 38, 19, on ? MINT : LINE)
  + (on ? text(x + w / 2, y + h - 33, 22, 'Chosen', INK, mid) : '');

const chore = (y, label) => tick(98, y, 24) + text(140, y + 10, 30, label, INK);

const code = (x, y) => sheet(x, y, 230, 176, 16, INK)
  + [[0, 60, MINT], [24, 110, GOLD], [24, 80, SKY], [48, 96, MINT], [24, 56, CORAL], [0, 60, MINT]]
    .map(([dx, w, c], i) => box(x + 26 + dx, y + 28 + i * 22, w, 10, 5, c)).join('');

/* The channel icons, the same paths the contact page uses (24x24). */
const ICONS = {
  email: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5l8-5v2z',
  phone: 'M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.27a11.4 11.4 0 0 0 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1a11.36 11.36 0 0 0 .57 3.58a1 1 0 0 1-.27 1.02l-2.18 2.19z',
  whatsapp: 'M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.963L2 22l5.233-1.372a9.948 9.948 0 0 0 4.778 1.22h.005c5.505 0 9.988-4.478 9.99-9.985A9.97 9.97 0 0 0 12.012 2zm4.846 13.197c-.267.751-1.353 1.378-1.854 1.488c-.452.1-1.042.181-2.923-.6a10.974 10.974 0 0 1-4.707-4.148c-.689-.916-1.12-1.956-1.12-3.037c0-1.196.623-1.787.848-2.022c.189-.197.49-.297.79-.297c.1 0 .195.005.282.009c.28.013.42.03.602.413c.224.473.766 1.867.831 2.001c.066.134.11.291.02.467c-.087.177-.132.29-.265.447c-.132.156-.277.348-.396.467c-.131.131-.269.274-.117.535c.151.258.675 1.112 1.445 1.8c.995.888 1.826 1.162 2.087 1.293c.26.13.413.109.567-.068c.153-.177.656-.763.831-1.024c.174-.26.35-.219.588-.13c.24.089 1.517.716 1.78.85c.262.133.437.2.503.312c.066.113.066.657-.201 1.408z',
  linkedin: 'M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 12.28h-3v-5.6c0-1.34-.03-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97v5.7h-3v-11h2.88v1.5h.04c.4-.76 1.38-1.56 2.84-1.56 3.03 0 3.6 2 3.6 4.59v6.47z',
  facebook: 'M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8v-6.93h-2.4v-2.87h2.4v-2.19c0-2.39 1.44-3.72 3.62-3.72 1.05 0 2.15.19 2.15.19v2.36h-1.21c-1.19 0-1.56.74-1.56 1.5v1.86h2.66l-.43 2.87h-2.23v6.93c4.56-.93 8-4.96 8-9.8z',
  instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  tiktok: 'M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z',
};
const icon = (name, x, y, size, fill) => `<path transform="translate(${x} ${y}) scale(${size / 24})" d="${ICONS[name]}" fill="${fill}"/>`;
/** Round channel badge, centred on x,y. */
const badge = (name, x, y, r, fill, mark = '#fff') => dot(x + 5, y + 8, r, INK, 'opacity="0.22"') + dot(x, y, r + 7, '#fff') + dot(x, y, r, fill)
  + icon(name, x - r * 0.56, y - r * 0.56, r * 1.12, mark);
/** The studio's avatar: the 11:11 on a dark disc. */
const avatar = (x, y, r) => dot(x, y, r, INK) + `<g transform="translate(${x} ${y}) scale(${r / 285}) translate(-256 -262)">${brandMark.digits(MINT)}</g>`;
const bar = (x, y, w, fill = SOFT, h = 12) => box(x, y, w, h, h / 2, fill);
const pencil = (x, y) => turn(38, x, y, box(x - 15, y - 100, 30, 24, 8, CORAL) + box(x - 15, y - 78, 30, 110, 0, GOLD) + `<path d="M${x - 15} ${y + 32}h30l-15 32z" fill="${PAPER}"/><path d="M${x - 6} ${y + 51}h12l-6 13z" fill="${INK}"/>`);
const plus = (x, y, r) => dot(x, y, r, GOLD) + `<path d="M${x - r * 0.45} ${y}h${r * 0.9}M${x} ${y - r * 0.45}v${r * 0.9}" stroke="${INK}" stroke-width="${r * 0.22}" stroke-linecap="round"/>`;

module.exports = {
  /* ---- how it works ---- */
  'choose-a-package': pack(26, 150, 156, 250, 'Starter') + pack(358, 150, 156, 250, 'Custom')
    + pack(172, 92, 196, 350, 'Plus', true) + tick(368, 96, 32, GREEN),

  'submit-requirements': sheet(80, 60, 380, 420)
    + [['Business name', 220], ['What you do', 270], ['Phone', 160]].map(([l, w], i) =>
      text(112, 112 + i * 100, 22, l, TEXT) + box(112, 126 + i * 100, 316, 48, 12, '#f4f0e8', `stroke="${SOFT}" stroke-width="2"`)
      + box(130, 144 + i * 100, w - (i === 2 ? 60 : 0), 12, 6, INK)).join('')
    + box(112, 398, 316, 56, 28, GREEN) + text(270, 435, 26, 'Send', '#fff', mid)
    + turn(40, 420, 330, box(405, 200, 34, 130, 6, GOLD) + box(405, 184, 34, 24, 8, CORAL)
      + `<path d="M405 330h34l-17 38z" fill="${PAPER}"/><path d="M415 352h14l-7 16z" fill="${INK}"/>`),

  payment: turn(-8, 230, 230, sheet(50, 110, 370, 232, 24, INK) + box(50, 158, 370, 46, 0, '#34303f')
      + box(82, 236, 62, 44, 8, GOLD) + [0, 1, 2, 3].map((i) => box(82 + i * 62, 300, 46, 12, 6, '#8d8799')).join(''))
    + sheet(300, 214, 190, 262, 14) + box(326, 246, 96, 14, 7, INK)
    + [0, 1, 2].map((i) => box(326, 282 + i * 28, 80 - i * 12, 10, 5, SOFT) + box(430, 282 + i * 28, 34, 10, 5, SOFT)).join('')
    + `<path d="M326 372H464" stroke="${SOFT}" stroke-width="3" stroke-dasharray="8 8"/>`
    + text(350, 432, 32, 'Paid', GREEN, mid) + tick(436, 420, 26),

  'content-collection': `<path d="M70 262Q70 240 92 240H210L244 274H448Q470 274 470 296V440Q470 462 448 462H92Q70 462 70 440Z" fill="#0c4a27"/>`
    + turn(-10, 140, 190, sheet(66, 86, 150, 200, 14) + text(90, 142, 42, 'Aa', INK)
      + [0, 1, 2, 3].map((i) => box(90, 164 + i * 24, 102 - (i % 2) * 28, 10, 5, SOFT)).join(''))
    + turn(4, 270, 170, sheet(196, 52, 170, 190, 14) + photo(210, 66, 142, 122, 8) + box(210, 204, 90, 12, 6, SOFT))
    + turn(12, 420, 200, sheet(350, 118, 130, 150, 14) + dot(415, 186, 38, CORAL) + `<path d="M415 160l8 18 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2z" fill="#fff"/>`)
    + `<path d="M50 322Q48 300 70 300H470Q492 300 490 322L472 458Q470 478 450 478H90Q70 478 68 458Z" fill="${MINT}"/>`
    + `<g fill="none" stroke="#0c4a27" stroke-width="12" stroke-linecap="round"><path d="M262 398l-16 16a24 24 0 0 1-34-34l24-24a24 24 0 0 1 34 0"/><path d="M278 380l16-16a24 24 0 0 1 34 34l-24 24a24 24 0 0 1-34 0"/></g>`,

  development: browser(44, 66, 420, 350,
      dot(82, 142, 13, CORAL) + box(332, 137, 44, 10, 5, SOFT) + box(390, 137, 44, 10, 5, SOFT)
      + photo(68, 172, 372, 118, 12)
      + [0, 1, 2].map((i) => box(68 + i * 128, 310, 116, 82, 12, i ? 'none' : PALE, `stroke="${i ? SOFT : MINT}" stroke-width="3" ${i ? 'stroke-dasharray="9 8"' : ''}`)).join(''))
    + code(276, 306),

  'customer-review': site(62, 56, 330, 420)
    + bubble(262, 92, 236, 'Looks great!', INK, '#fff', 'right')
    + bubble(214, 330, 288, 'Bigger logo please', GOLD, INK, 'right'),

  'updates-revisions': sheet(56, 78, 428, 382, 24)
    + text(74, 144, 34, 'Your changes', INK)
    + chore(208, 'Bigger logo') + chore(280, 'New photo')
    + chore(352, 'Updated prices') + box(74, 404, 392, 14, 7, LINE) + box(74, 404, 392, 14, 7, GREEN),

  deployment: dot(270, 268, 205, '#fff', 'opacity="0.14"') + dot(270, 268, 150, '#fff', 'opacity="0.16"')
    + [[92, 130], [440, 108], [472, 330], [70, 342], [390, 60]].map(([x, y], i) => dot(x, y, 6 + (i % 3) * 2, PAPER)).join('')
    + turn(28, 270, 262, `<path d="M240 372L270 474L300 372Z" fill="${GOLD}"/><path d="M252 372L270 432L288 372Z" fill="${CORAL}"/>`
      + `<path d="M212 268L160 344L218 352Z" fill="#0c4a27"/><path d="M328 268L380 344L322 352Z" fill="#0c4a27"/>`
      + `<path d="M270 62C336 128 344 256 318 376H222C196 256 204 128 270 62Z" fill="${PAPER}"/>`
      + `<path d="M270 62C298 90 315 124 324 162H216C225 124 242 90 270 62Z" fill="${INK}"/>`
      + dot(270, 224, 36, INK) + dot(270, 224, 24, SKY) + box(222, 330, 96, 16, 0, MINT)),

  delivered: [[60, 80, CORAL, 20], [480, 90, GOLD, -30], [440, 46, PAPER, 40], [110, 46, PAPER, -20], [40, 220, GOLD, 50], [504, 250, CORAL, 15]]
      .map(([x, y, c, d]) => turn(d, x, y, box(x - 9, y - 5, 22, 11, 3, c))).join('')
    + site(50, 90, 350, 370)
    + phone(346, 194, 156, 290, dot(378, 252, 10, CORAL) + photo(366, 274, 116, 84, 10) + box(366, 374, 84, 14, 7, INK)
      + box(366, 398, 104, 9, 4, SOFT) + box(366, 422, 70, 28, 14, GREEN))
    + box(176, 60, 154, 60, 30, INK) + dot(208, 90, 10, MINT) + text(262, 101, 30, 'Live', '#fff', mid),

  'free-update-period': sheet(66, 84, 370, 360, 24)
    + `<path d="M66 162V108Q66 84 90 84H412Q436 84 436 108V162Z" fill="${INK}"/>`
    + [150, 352].map((x) => box(x - 9, 58, 18, 54, 9, PAPER, `stroke="${INK}" stroke-width="5"`)).join('')
    + text(251, 136, 28, 'Free updates', '#fff', mid)
    + Array.from({ length: 20 }, (_, i) => box(94 + (i % 5) * 64, 188 + Math.floor(i / 5) * 60, 50, 46, 10, i < 14 ? MINT : '#f0ebe1')).join('')
    + dot(424, 412, 74, INK) + `<g fill="none" stroke="${MINT}" stroke-width="12" stroke-linecap="round"><path d="M390 404a36 36 0 0 1 64-16"/><path d="M458 420a36 36 0 0 1-64 16"/></g>`
    + `<path d="M466 372v28h-28z" fill="${MINT}"/><path d="M382 452v-28h28z" fill="${MINT}"/>`,

  /* ---- referral agents ---- */
  'apply-to-join': turn(5, 380, 260, sheet(272, 96, 210, 300, 16) + box(272, 96, 210, 20, 8, '#7c4dff')
      + text(296, 160, 24, 'Google Form', INK)
      + [0, 1, 2].map((i) => dot(306, 206 + i * 46, 9, i ? PAPER : '#7c4dff', 'stroke="#7c4dff" stroke-width="4"') + box(328, 200 + i * 46, 118 - i * 20, 12, 6, SOFT)).join('')
      + box(296, 336, 92, 34, 17, '#7c4dff'))
    + phone(64, 56, 230, 424, `<path d="M74 118V92Q74 66 100 66H258Q284 66 284 92V118Z" fill="#0c5c40"/>`
      + box(149, 76, 60, 10, 5, INK) + text(179, 110, 21, 'WhatsApp', '#fff', mid)
      + box(110, 146, 160, 74, 18, '#d3f8c8') + text(190, 176, 21, 'Hi! I want', INK, mid) + text(190, 202, 21, 'to join', INK, mid)
      + box(88, 240, 142, 50, 18, '#ece7dd') + text(159, 272, 21, 'Welcome!', INK, mid)
      + box(88, 424, 150, 34, 17, '#ece7dd') + dot(258, 441, 17, GREEN)),

  'get-your-code': turn(-5, 270, 260, `<path d="M74 138H466Q492 138 492 164V239a24 24 0 0 0 0 48V362Q492 388 466 388H74Q48 388 48 362V287a24 24 0 0 0 0-48V164Q48 138 74 138Z" fill="${INK}" opacity="0.22" transform="translate(8 12)"/><path d="M74 138H466Q492 138 492 164V239a24 24 0 0 0 0 48V362Q492 388 466 388H74Q48 388 48 362V287a24 24 0 0 0 0-48V164Q48 138 74 138Z" fill="${INK}"/>`
      + text(270, 204, 24, 'YOUR CODE', '#cfc8bb', `${mid} letter-spacing="4"`)
      + `<text x="270" y="300" font-size="86" font-weight="700" fill="${GOLD}" text-anchor="middle" font-family="Consolas, monospace">ADA-01</text>`
      + `<path d="M96 334H444" stroke="#5a5464" stroke-width="4" stroke-dasharray="10 10"/>`)
    + tick(446, 142, 38, GREEN),

  'share-your-link': `<g stroke="${INK}" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round" fill="none"><path d="M270 268L112 122"/><path d="M270 268L428 122"/><path d="M270 268L112 424"/><path d="M270 268L428 424"/></g>`
    + person(112, 118, 62, '#8a5a3c', CORAL) + person(428, 118, 62, '#5f3b26', SKY)
    + person(112, 420, 62, '#6f4630', GREEN) + person(428, 420, 62, '#a8714e', '#7c4dff')
    + sheet(64, 222, 412, 92, 46, INK)
    + `<text x="270" y="277" font-size="27" font-weight="700" fill="#fff" text-anchor="middle" font-family="Consolas, monospace">get-started/?ref=<tspan fill="${GOLD}">ADA-01</tspan></text>`,

  'we-build-it': site(50, 60, 360, 400) + code(282, 304),

  'you-get-paid': turn(-4, 200, 100, sheet(44, 40, 330, 134, 18, PALE) + text(209, 84, 24, 'STARTER', TEXT, mid) + text(209, 140, 46, 'NGN 10,000', '#0c5a2d', mid))
    + turn(3, 330, 260, sheet(166, 192, 330, 134, 18, PALE) + text(331, 236, 24, 'PLUS', TEXT, mid) + text(331, 292, 46, 'NGN 15,000', '#0c5a2d', mid))
    + sheet(60, 360, 420, 130, 26, INK) + text(92, 416, 28, 'Custom', '#fff') + text(92, 454, 23, 'Agreed per project', '#cfc8bb')
    + box(400, 398, 80, 54, 27, GOLD) + dot(428, 425, 11, INK),

  /* ---- ways to reach us ---- */
  email: `<path d="M70 236L270 96L470 236V440Q470 462 448 462H92Q70 462 70 440Z" fill="${INK}" opacity="0.25" transform="translate(8 12)"/><path d="M70 236L270 96L470 236V440H70Z" fill="#c9d8f5"/>`
    + sheet(112, 74, 316, 300) + text(142, 126, 24, 'New website', INK) + bar(142, 150, 250) + bar(142, 176, 216) + bar(142, 202, 236)
    + `<path d="M70 236L236 356Q270 380 304 356L470 236V440Q470 462 448 462H92Q70 462 70 440Z" fill="#fff"/><path d="M74 454L232 352M466 454L308 352" stroke="${SOFT}" stroke-width="5" stroke-linecap="round"/>`
    + badge('email', 440, 112, 48, '#2f6fed'),

  phone: phone(146, 40, 248, 456, box(156, 50, 228, 436, 26, '#143524') + box(240, 60, 60, 10, 5, INK)
      + dot(270, 196, 86, MINT, 'opacity="0.16"') + dot(270, 196, 70, MINT, 'opacity="0.2"') + avatar(270, 196, 54)
      + text(270, 306, 26, 'Elevven11 Studio', '#fff', mid) + text(270, 338, 20, 'Calling', MINT, mid)
      + dot(214, 420, 32, '#ef4444') + turn(135, 214, 420, icon('phone', 197, 403, 34, '#fff')) + dot(326, 420, 32, '#22c55e') + icon('phone', 309, 403, 34, '#fff'))
    + `<g fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"><path d="M104 150Q66 214 104 278"/><path d="M66 118Q8 214 66 310" opacity="0.5"/><path d="M436 150Q474 214 436 278"/><path d="M474 118Q532 214 474 310" opacity="0.5"/></g>`,

  whatsapp: phone(118, 34, 304, 468, box(128, 44, 284, 448, 26, '#efe7dc') + `<path d="M128 122V70Q128 44 154 44H386Q412 44 412 70V122Z" fill="#0c5c40"/>` + box(240, 54, 60, 10, 5, INK)
      + avatar(162, 94, 19) + text(192, 102, 22, 'Elevven11 Studio', '#fff')
      + box(196, 146, 200, 78, 18, '#d3f8c8') + text(296, 178, 22, 'Hi! I need', INK, mid) + text(296, 206, 22, 'a website', INK, mid)
      + box(144, 244, 206, 52, 18, '#fff') + text(247, 278, 22, 'What do you do?', INK, mid)
      + box(214, 316, 182, 52, 18, '#d3f8c8') + text(305, 350, 22, 'I run a salon', INK, mid)
      + box(144, 388, 92, 44, 18, '#fff') + dot(172, 410, 6, SOFT) + dot(190, 410, 6, SOFT) + dot(208, 410, 6, SOFT)
      + box(144, 444, 206, 34, 17, '#fff') + dot(380, 461, 18, GREEN))
    + badge('whatsapp', 436, 112, 50, '#1fae54'),

  linkedin: sheet(56, 66, 428, 404, 24) + `<path d="M56 196V90Q56 66 80 66H460Q484 66 484 90V196Z" fill="${INK}"/>`
    + `<g transform="translate(270 128) scale(0.46) translate(-256 -262)">${brandMark.digits(MINT)}</g>`
    + box(84, 150, 96, 96, 18, '#fff') + box(92, 158, 80, 80, 14, INK) + `<g transform="translate(132 198) scale(0.14) translate(-256 -262)">${brandMark.digits(MINT)}</g>`
    + text(84, 290, 32, 'Elevven11 Studio', INK) + bar(84, 310, 250) + bar(84, 334, 180)
    + box(84, 376, 180, 58, 29, '#0a66c2') + text(174, 414, 25, 'Follow', '#fff', mid)
    + box(280, 376, 168, 58, 29, '#fff', 'stroke="#0a66c2" stroke-width="4"') + text(364, 414, 25, 'Message', '#0a66c2', mid)
    + box(416, 26, 92, 92, 22, '#fff') + icon('linkedin', 427, 37, 70, '#0a66c2'),

  facebook: sheet(62, 48, 416, 440, 24) + avatar(112, 100, 30) + text(156, 98, 25, 'Elevven11 Studio', INK) + bar(156, 112, 90)
    + bar(86, 150, 330) + bar(86, 174, 240) + photo(62, 204, 416, 196, 0)
    + dot(100, 444, 23, '#1877f2') + `<path d="M89 442h7v14h-7zM99 456v-14l5-11q6 0 5 9h7q4 1 3 5l-3 9q-1 2-4 2z" fill="#fff"/>`
    + dot(134, 444, 23, '#ef4460', 'stroke="#fff" stroke-width="4"') + `<path d="M134 456l-11-11a7 7 0 0 1 11-8a7 7 0 0 1 11 8z" fill="#fff"/>`
    + box(300, 422, 154, 46, 23, '#e7f0fe') + text(377, 453, 23, 'Message', '#1463d1', mid)
    + badge('facebook', 462, 74, 46, '#1877f2'),

  instagram: phone(122, 34, 296, 468, dot(180, 122, 44, '#e1306c') + dot(180, 122, 38, PAPER) + avatar(180, 122, 33)
      + text(236, 118, 18, 'elevven11studio', INK) + box(238, 130, 140, 34, 10, '#d62976') + text(308, 154, 20, 'Follow', '#fff', mid)
      + [[GREEN, 0], [INK, 1], [CORAL, 2], [GOLD, 3], ['#7c4dff', 4], [SKY, 5], [INK, 6], [MINT, 7], ['#e1306c', 8]].map(([c, i]) => {
        const x = 134 + (i % 3) * 92, y = 192 + Math.floor(i / 3) * 96;
        const on = c === INK ? MINT : '#fff';
        return box(x, y, 88, 92, 6, c) + [
          box(x + 16, y + 22, 56, 44, 6, on) + box(x + 16, y + 22, 56, 10, 4, INK), `<g transform="translate(${x + 44} ${y + 46}) scale(0.15) translate(-256 -262)">${brandMark.digits(MINT)}</g>`,
          dot(x + 44, y + 46, 22, on), bar(x + 16, y + 28, 56, INK, 9) + bar(x + 16, y + 46, 40, INK, 9),
          `<path d="M${x + 34} ${y + 28}l28 18l-28 18z" fill="${on}"/>`, box(x + 28, y + 16, 32, 60, 8, INK) + box(x + 32, y + 22, 24, 46, 4, on),
          bar(x + 16, y + 28, 30, GOLD, 8) + bar(x + 26, y + 44, 44, MINT, 8) + bar(x + 16, y + 60, 36, CORAL, 8), tick(x + 44, y + 46, 24), text(x + 44, y + 62, 46, '?', on, mid)][i];
      }).join(''))
    + badge('instagram', 446, 70, 46, '#d62976'),

  tiktok: phone(136, 34, 268, 468, box(146, 44, 248, 448, 26, '#17141f') + box(240, 54, 60, 10, 5, INK)
      + photo(160, 96, 170, 264, 14) + dot(245, 226, 44, INK, 'opacity="0.72"') + `<path d="M232 204l36 22l-36 22z" fill="#fff"/>`
      + avatar(366, 226, 18) + `<path d="M366 292l-15-15a10 10 0 0 1 15-11a10 10 0 0 1 15 11z" fill="#fe2c55"/>` + box(352, 316, 28, 22, 9, '#fff') + `<path d="M358 334v12l10-10z" fill="#fff"/>` + `<path d="M352 384q2-16 16-16v-9l16 14l-16 14v-9q-10 0-16 6z" fill="#fff"/>`
      + text(166, 408, 21, '@elevven11studio', '#fff') + bar(166, 422, 160, '#5a5464', 10) + bar(166, 456, 208, '#3a3444', 6) + bar(166, 456, 90, '#fff', 6))
    + dot(434, 112, 57, '#fff') + dot(434, 112, 50, INK) + icon('tiktok', 402, 82, 60, '#25f4ee') + icon('tiktok', 408, 86, 60, '#fe2c55') + icon('tiktok', 405, 84, 60, '#fff'),

  /* ---- common questions ---- */
  'do-i-really-pay-no-hosting-fee': site(54, 56, 340, 390)
    + turn(-7, 370, 370, `<path d="M236 302H470Q490 302 490 322V432Q490 452 470 452H236L184 377Z" fill="${INK}" opacity="0.22" transform="translate(8 12)"/><path d="M236 302H470Q490 302 490 322V432Q490 452 470 452H236L184 377Z" fill="${GOLD}"/>`
      + dot(222, 377, 11, '#0f7a3a') + text(362, 356, 25, 'Hosting', INK, mid) + text(362, 416, 50, 'NGN 0', INK, mid)),

  'is-a-custom-domain-included': browser(40, 84, 460, 340, box(62, 148, 416, 62, 31, '#fff', `stroke="${GREEN}" stroke-width="5"`)
      + `<path d="M84 176v-7a9 9 0 0 1 18 0v7" fill="none" stroke="${GREEN}" stroke-width="5"/>` + box(80, 174, 26, 20, 5, GREEN)
      + text(118, 188, 24, 'www.yourbusiness.com', INK) + photo(62, 232, 200, 164, 12) + bar(284, 244, 180, INK, 18) + bar(284, 280, 194) + bar(284, 304, 160) + box(284, 344, 118, 40, 20, GREEN))
    + dot(426, 416, 68, INK, 'opacity="0.2"') + dot(420, 408, 66, SKY) + `<g fill="none" stroke="${INK}" stroke-width="6"><circle cx="420" cy="408" r="63"/><ellipse cx="420" cy="408" rx="27" ry="63"/><path d="M357 408H483M367 376H473M367 440H473"/></g>`,

  'what-counts-as-a-free-update': sheet(66, 64, 408, 412, 24)
    + ['New text', 'New photos', 'Phone number', 'Social links'].map((l, i) => tick(114, 122 + i * 96, 25) + text(158, 133 + i * 96, 31, l, INK)
      + (i < 3 ? box(96, 168 + i * 96, 348, 3, 1, LINE) : '')).join('')
    + pencil(424, 392),

  'what-doesnt-count-as-a-free-update': site(44, 74, 268, 340)
    + [['New pages', 70], ['Online shop', 172], ['Bookings', 274], ['Logins', 376]].map(([l, y]) => sheet(262, y, 238, 80, 20, INK) + plus(304, y + 40, 22) + text(342, y + 50, 26, l, '#fff')).join(''),

  'how-long-does-delivery-take': site(44, 60, 330, 390) + dot(396, 370, 112, INK, 'opacity="0.22"') + dot(388, 358, 110, INK) + dot(388, 358, 92, PAPER)
    + `<path d="M388 358V266A92 92 0 0 1 468 404Z" fill="${MINT}"/>`
    + Array.from({ length: 12 }, (_, i) => turn(i * 30, 388, 358, box(385, 274, 6, i % 3 ? 10 : 18, 3, INK))).join('')
    + `<path d="M388 358V296M388 358L432 383" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>` + dot(388, 358, 11, CORAL)
    + box(364, 222, 48, 26, 8, INK),

  'what-do-i-need-to-provide': turn(-6, 150, 150, sheet(40, 58, 214, 180) + photo(56, 74, 182, 122, 8) + bar(56, 210, 110))
    + turn(5, 390, 150, sheet(286, 62, 206, 170) + text(389, 108, 22, 'Your logo', TEXT, mid) + `<path d="M389 126l46 26v36l-46 26l-46-26v-36z" fill="#7c4dff"/>` + dot(389, 170, 17, '#fff'))
    + turn(4, 150, 380, sheet(44, 286, 212, 178) + text(66, 326, 22, 'Colors', TEXT) + [CORAL, GOLD, GREEN, INK].map((c, i) => dot(88 + i * 41, 386, 28, c, 'stroke="#fffdf8" stroke-width="4"')).join('') + bar(66, 432, 130))
    + turn(-4, 390, 380, sheet(282, 278, 214, 190) + text(304, 318, 22, 'Contacts', TEXT) + ['phone', 'email', 'whatsapp'].map((n, i) => icon(n, 304, 336 + i * 40, 28, GREEN) + bar(344, 344 + i * 40, 126 - i * 18)).join('')),

  'can-i-refer-people-and-earn-money': `<path d="M130 170Q270 60 410 170" fill="none" stroke="${INK}" stroke-width="7" stroke-dasharray="4 16" stroke-linecap="round"/><path d="M394 146l22 30l-36 4z" fill="${INK}"/>`
    + person(122, 226, 78, '#8a5a3c', CORAL) + person(418, 226, 78, '#5f3b26', SKY)
    + turn(-4, 270, 400, sheet(98, 336, 344, 144, 18, PALE) + box(114, 352, 312, 112, 12, 'none', `stroke="${GREEN}" stroke-width="4"`) + dot(270, 408, 40, GREEN) + `<path d="M256 426V390L284 426V390M248 402H292M248 414H292" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` + dot(148, 408, 11, MINT) + dot(392, 408, 11, MINT)),

  'what-if-my-website-needs-are-more-complex-than-t': browser(50, 54, 440, 236, bar(78, 124, 210, INK, 20) + bar(78, 160, 270) + bar(78, 186, 220) + box(78, 220, 130, 42, 21, GREEN) + photo(372, 118, 92, 144, 10))
    + `<path d="M130 290V344M270 290V344M410 290V344" stroke="${INK}" stroke-width="8"/>`
    + [['Payments', GOLD, 56], ['Logins', MINT, 200], ['Data', SKY, 344]].map(([l, c, x], i) => sheet(x, 340, 140, 136, 20, INK)
      + [box(x + 42, 366, 56, 38, 7, c) + box(x + 42, 376, 56, 8, 0, INK), dot(x + 70, 374, 13, c) + `<path d="M${x + 46} 406a24 20 0 0 1 48 0z" fill="${c}"/>`,
        `<path d="M${x + 46} 370v30a24 9 0 0 0 48 0v-30z" fill="${c}"/><ellipse cx="${x + 70}" cy="370" rx="24" ry="9" fill="#fff"/>`][i] + text(x + 70, 450, 23, l, '#fff', mid)).join(''),
};
