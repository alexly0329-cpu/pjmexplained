// Scene pieces shared by the PJM lessons. Grid units as in iso.js: x → right-down, y → left-down, z → up.
import { house, pylon, q } from './common.js';

export const LC = 'https://learn.pjm.com/';
export const PJ = 'https://www.pjm.com/';
// Source links shown under the Knowledge Check: [label, url].
export const src = (label, path, base = LC) => [label, path.startsWith('http') ? path : base + path];

// Power plant: a hall with a stack. color picks the fuel tint.
export function plant(s, id, x, y, label, o = {}) {
  const c = o.color || 'concrete';
  s.box(id, x, y, 0, 1.5, 1.3, 1.0, c, { ...o, label: undefined });
  s.cyl(id, x + 0.45, y + 0.4, 1.0, 0.22, 1.1, 'grey', { from: o.from, until: o.until, k: x + y + 3.2 });
  if (label) s.label(id + ':l', x + 0.75, y + 0.65, 2.1, label, { from: o.from, until: o.until, ...(o.lopt || {}) });
}
// Row of transmission towers along a straight run; returns nothing, adds one raw element per tower.
export function towers(s, id, pts, o = {}) {
  pts.forEach(([x, y], i) => s.raw(id, pylon(x, y, o.h ?? 3.0), { k: x + y + 0.5, from: o.from, until: o.until }));
}
export function sub(s, id, x, y, label, o = {}) {
  s.box(id, x, y, 0, 1.1, 1.0, 0.7, 'concrete', { ...o, label, extra: `<path class="thin" d="M${q([x + 0.2, y, 0.7])}L${q([x + 0.2, y, 1.2])}M${q([x + 0.6, y, 0.7])}L${q([x + 0.6, y, 1.2])}M${q([x + 0.2, y, 1.2])}L${q([x + 0.6, y, 1.2])}"/>` });
}
export function homes(s, id, x, y, label, o = {}) {
  house(s, id, x, y, { from: o.from, until: o.until });
  house(s, id, x + 1.9, y, { from: o.from, until: o.until, label });
}
// Office tower or control centre: tall box with window bands.
export function building(s, id, x, y, label, o = {}) {
  const w = o.w ?? 1.4, d = o.d ?? 1.2, h = o.h ?? 2.2;
  let bands = '';
  for (let z = 0.4; z < h - 0.2; z += 0.45) bands += `<path class="thin" d="M${q([x + w, y + 0.15, z])}L${q([x + w, y + d - 0.15, z])}M${q([x + 0.15, y + d, z])}L${q([x + w - 0.15, y + d, z])}"/>`;
  s.box(id, x, y, 0, w, d, h, o.color || 'white', { ...o, label, extra: bands });
}
// PJM control room: low building with a glowing wall screen.
export function control(s, id, x, y, o = {}) {
  const w = 1.8, d = 1.4, h = 1.0;
  const scr = `<polygon fill="#1d2a24" stroke="var(--obj-edge)" stroke-width="1.5" points="${[[x + w, y + 0.2, 0.25], [x + w, y + d - 0.2, 0.25], [x + w, y + d - 0.2, 0.8], [x + w, y + 0.2, 0.8]].map(q).join(' ')}"/><path class="glow" stroke="#e9fc82" stroke-width="1.6" fill="none" d="M${q([x + w, y + 0.3, 0.5])}L${q([x + w, y + 0.55, 0.65])}L${q([x + w, y + 0.8, 0.4])}L${q([x + w, y + 1.0, 0.6])}"/>`;
  s.box(id, x, y, 0, w, d, h, o.color || 'white', { ...o, label: o.label ?? { t: 'PJM control room', icon: 'gauge' }, extra: scr });
}
// A small stack of coins for money flows.
export function coins(s, id, x, y, o = {}) {
  for (let i = 0; i < 3; i++) s.cyl(id, x, y, i * 0.16, 0.28, 0.14, 'yellow', { ...o, label: i === 2 ? o.label : undefined, k: x + y + 1 + i * 0.01 });
}
// PJM fact sheet PDF by file name, e.g. fs('PJM at a Glance', 'pjm-at-a-glance').
export const fs = (label, name) => [label + ' (PDF)', `${PJ}-/media/DotCom/about-pjm/newsroom/fact-sheets/${name}.pdf`];
