import { smooth } from './common.js';
import { src, PJ } from './kit.js';

// A drawn mock of the Markets & Operations homepage (learn.pjm.com/electricity-basics/markets-ops-dashboard). Numbers are illustrative.
const T = (x, y, t, st = '') => `<text x="${x}" y="${y}" style="${st}">${t}</text>`;
const tile = (x, y, w, h, title, inner, id) => [id, `<g class="chartcard"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--card, #fff)" stroke="var(--obj-edge)" stroke-width="2"/>${T(x + 10, y + 16, title, 'font-size:9px;font-weight:700;letter-spacing:.06em;fill:var(--muted)')}${inner}</g>`];
const big = (x, y, t) => T(x, y, t, 'font-size:20px;font-weight:800;fill:var(--ink)');
const icon = (x, y, l, on) => `<circle cx="${x}" cy="${y}" r="9" fill="${on ? '#f06fa8' : '#e4e0d8'}" stroke="var(--obj-edge)" stroke-width="1.6"/>${T(x + 14, y + 3, l, 'font-size:9px;fill:var(--ink)')}`;
const pie = (cx, cy, r, parts) => {
  let a0 = -Math.PI / 2, out = '';
  for (const [v, c] of parts) {
    const a1 = a0 + v * 2 * Math.PI, L = v > 0.5 ? 1 : 0;
    out += `<path d="M${cx},${cy}L${(cx + r * Math.cos(a0)).toFixed(1)},${(cy + r * Math.sin(a0)).toFixed(1)}A${r},${r} 0 ${L} 1 ${(cx + r * Math.cos(a1)).toFixed(1)},${(cy + r * Math.sin(a1)).toFixed(1)}Z" fill="${c}" stroke="var(--obj-edge)" stroke-width="1.2"/>`;
    a0 = a1;
  }
  return out;
};
const line = (x0, y0, w, h, ys, c, dash = '') => `<path d="${smooth(ys.map((v, i) => [x0 + (i * w) / (ys.length - 1), y0 + h - v * h]))}" fill="none" stroke="${c}" stroke-width="2.2" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
const LOAD_F = [.45, .4, .42, .55, .7, .78, .85, .95, .9, .7, .55], LOAD_A = [.47, .41, .44, .58, .72, .8, .86];

function board() {
  const g = [];
  g.push(tile(40, 40, 160, 66, 'CURRENT LOAD', big(50, 90, '112,480 MW'), 'load'));
  g.push(tile(210, 40, 160, 66, 'FORECAST PEAK TODAY', big(220, 90, '128,900 MW'), 'peak'));
  g.push(tile(380, 40, 150, 66, 'PJM-WIDE LMP', big(390, 90, '$41.27'), 'lmp'));
  g.push(tile(540, 40, 180, 66, 'STATUS', icon(556, 68, 'Shortage pricing', true) + icon(556, 92, 'Capacity Performance', false), 'icons'));
  g.push(tile(40, 118, 220, 150, 'FUEL MIX NOW', pie(110, 200, 52, [[.43, '#f0c08f'], [.32, '#cfc0e8'], [.13, '#5a606b'], [.09, '#a6d38b'], [.03, '#7fb9e3']]) + T(176, 172, 'gas 43%', 'font-size:9px') + T(176, 188, 'nuclear 32%', 'font-size:9px') + T(176, 204, 'coal 13%', 'font-size:9px') + T(176, 220, 'renewables 9%', 'font-size:9px') + T(176, 236, 'other 3%', 'font-size:9px'), 'mix'));
  g.push(tile(270, 118, 250, 150, 'LOAD: FORECAST VS ACTUAL', `<path class="ax" d="M285,250H505"/>` + line(285, 140, 220, 105, LOAD_F, '#7c63d0', '5 4') + line(285, 140, 135, 105, LOAD_A.map((v, i) => v), '#d0683a') + T(290, 262, 'midnight', 'font-size:8px') + T(470, 262, 'midnight', 'font-size:8px'), 'curve'));
  g.push(tile(530, 118, 190, 150, 'LMP BY ZONE', [[560, 150, '#a6d38b', '$28'], [620, 160, '#fde3a7', '$39'], [680, 150, '#f0c08f', '$47'], [575, 205, '#fde3a7', '$36'], [640, 215, '#e5534b', '$88'], [700, 205, '#f0c08f', '$51']].map(([x, y, c, t]) => `<rect x="${x - 24}" y="${y - 16}" width="48" height="34" rx="6" fill="${c}" stroke="var(--obj-edge)" stroke-width="1.4"/>${T(x - 12, y + 4, t, 'font-size:10px;font-weight:700;fill:#0f2433')}`).join(''), 'zones'));
  g.push(tile(40, 280, 330, 110, 'RESERVES & REGULATION PRICES', T(54, 312, 'Synchronized reserve', 'font-size:10px') + T(300, 312, '$12.40', 'font-size:10px;font-weight:700') + T(54, 336, 'Non-synchronized reserve', 'font-size:10px') + T(300, 336, '$2.10', 'font-size:10px;font-weight:700') + T(54, 360, 'Regulation', 'font-size:10px') + T(300, 360, '$18.75', 'font-size:10px;font-weight:700'), 'anc'));
  g.push(tile(380, 280, 160, 110, 'WIND', `<path class="ax" d="M392,374H528"/>` + line(392, 304, 136, 66, [.6, .7, .55, .4, .35, .5, .62], '#2a9d8f', '5 4') + line(392, 304, 80, 66, [.58, .66, .5, .44], '#2a9d8f'), 'wind'));
  g.push(tile(550, 280, 170, 110, 'SOLAR', `<path class="ax" d="M562,374H708"/>` + line(562, 304, 146, 66, [0, 0, .2, .7, .9, .6, .1, 0], '#dfb04e', '5 4') + line(562, 304, 85, 66, [0, 0, .22, .66, .82], '#dfb04e'), 'solar'));
  g.push(tile(40, 402, 680, 40, 'EMERGENCY PROCEDURES', T(230, 427, 'Hot Weather Alert · Cold Weather Alert · Maximum Generation Emergency Alert', 'font-size:10px;fill:var(--ink)'), 'alerts'));
  return g;
}

export default {
  id: 'dashboard', title: 'Reading the Dashboard', icon: 'gauge', time: 5, level: 'Beginner',
  tagline: 'PJM’s Markets & Operations homepage, tile by tile: what each number means and when an icon turns pink.',
  src: [src('Markets & Operations Dashboard', 'electricity-basics/markets-ops-dashboard.aspx'), src('Markets & Operations (live)', 'markets-and-operations', PJ)],
  stats: [{ id: 'tile', label: 'Tile', icon: 'gauge' }, { id: 'means', label: 'Tells you', icon: 'bulb' }],
  legend: [['#f06fa8', 'icon lit (event active)'], ['#7c63d0', 'forecast'], ['#d0683a', 'actual']],
  learn: [
    { t: 'Load now and today’s forecast peak', at: 0 }, { t: 'Shortage pricing and Capacity Performance icons', at: 1 },
    { t: 'The live fuel mix', at: 2 }, { t: 'Forecast vs actual load', at: 3 }, { t: 'Zonal LMPs and reserve prices', at: 4 },
    { t: 'Wind, solar and emergency alerts', at: 5 },
  ],
  build(s) {
    for (const [id, html] of board()) s.raw(id, html, { k: 3000 });
  },
  steps: [
    {
      short: 'Load', tag: 'CONCEPT', title: 'How much power is being used',
      body: ['The Markets & Operations homepage is a real-time snapshot of PJM’s grid and markets. The first tiles show the current PJM load in megawatts and the day’s forecast peak load.',
        'Load is total demand across the footprint right now. The peak is the highest hour expected today.'],
      callout: { k: 'know', t: 'Numbers in this drawing are illustrative. Open the live page from the sources link to compare.' },
      focus: ['load', 'peak'], stats: { tile: 'Current load / forecast peak', means: 'demand now vs expected max' },
    },
    {
      short: 'Pink icons', tag: 'CONCEPT', title: 'Two icons that turn pink',
      body: ['The shortage pricing icon turns pink when PJM cannot meet its generation reserve requirement. Prices then reflect the true, tight state of the system, which attracts resources to respond.',
        'The Capacity Performance icon turns pink when PJM calls on resources committed under its Capacity Performance rules and assesses how they respond.'],
      callout: { k: 'warn', t: 'Pink means the grid is tight. Both events can bring very high prices or penalties for resources that fail to perform.' },
      focus: ['icons'], stats: { tile: 'Status icons', means: 'reserve shortage / performance assessment' },
    },
    {
      short: 'Fuel mix', tag: 'NUMBERS', title: 'What is generating right now',
      body: ['The pie chart shows the real-time fuel mix. Hovering a slice shows how many megawatts that fuel is producing.',
        'Inside the renewables slice you can see wind, solar, hydro and other renewables separately.'],
      focus: ['mix'], stats: { tile: 'Fuel mix', means: 'MW by fuel, live' },
    },
    {
      short: 'Load curve', tag: 'CONCEPT', title: 'Forecast vs actual',
      body: ['This chart compares the day’s forecast load (dashed) with actual load and the current hour. Hovering shows the megawatts for each.',
        'When the solid line runs above the dashed one, demand is beating the forecast and operators may need more generation.'],
      focus: ['curve'], stats: { tile: 'Load chart', means: 'forecast accuracy' },
    },
    {
      short: 'Prices', tag: 'CONCEPT', title: 'Prices by zone and service',
      body: ['The locational marginal price (LMP) map breaks the current price down by PJM transmission zone. A zone behind a congested line shows a higher price.',
        'The ancillary tile shows prices in the synchronized and non-synchronized reserve markets by region, plus the current regulation price.'],
      focus: ['lmp', 'zones', 'anc'], stats: { tile: 'LMP map / reserves', means: 'where power is scarce' },
    },
    {
      short: 'Renewables & alerts', tag: 'CONCEPT', title: 'Wind, solar and emergencies',
      body: ['Separate charts compare forecast, actual and current-hour wind and solar output.',
        'The page also flags a subset of emergency procedures when they take effect: Hot and Cold Weather Alerts and Maximum Generation Emergency Alerts.'],
      focus: ['wind', 'solar', 'alerts'], stats: { tile: 'Wind, solar, alerts', means: 'renewable output and grid stress' },
    },
  ],
};
