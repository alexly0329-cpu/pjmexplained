import { smooth } from './common.js';
import { plant, control, src } from './kit.js';

// From learn.pjm.com "How PJM Schedules Generation to Meet Demand" and "How PJM & Generators Continually Balance the Grid".
// Stacked daily load: base load flat, intermediate and peaking units on top. Illustrative.
const LOAD = [.62, .58, .55, .53, .53, .55, .60, .66, .72, .78, .84, .89, .93, .96, .98, 1, 1, .99, .96, .92, .88, .82, .75, .68, .62];
const X = (h) => 30 + h * 11, Y = (v) => 150 - v * 112;
const band = (lo, hi, c) => `<path d="M${X(0)},${Y(lo(0))}${LOAD.map((_, h) => `L${X(h)},${Y(hi(h))}`).join('')}L${X(24)},${Y(lo(24))}${LOAD.map((_, h) => `L${X(24 - h)},${Y(lo(24 - h))}`).join('')}Z" fill="${c}" stroke="var(--obj-edge)" stroke-width="1"/>`;
const BASE = 0.5, MID = (h) => Math.min(LOAD[h], 0.85);
const stack = band(() => 0, () => BASE, '#cfc0e8') + band(() => BASE, MID, '#f0c08f') + band(MID, (h) => LOAD[h], '#e5534b')
  + `<path d="${smooth(LOAD.map((v, h) => [X(h), Y(v + 0.08)]))}" fill="none" stroke="#2b2722" stroke-width="1.8" stroke-dasharray="5 4"/>`
  + `<path class="ax" d="M30,150H294"/><text x="34" y="${Y(.25)}" style="font-size:9px;font-weight:700;fill:#0f2433">base load: nuclear, large coal</text><text x="120" y="${Y(.68)}" style="font-size:9px;font-weight:700;fill:#0f2433">intermediate</text><text x="170" y="${Y(.9)}" style="font-size:9px;font-weight:700;fill:#0f2433">peakers</text><text x="34" y="40" style="font-size:8.5px">dashed: forecast + reserve</text>`;

export default {
  id: 'scheduling', title: 'Scheduling Generation', icon: 'clock', time: 6, level: 'Beginner',
  tagline: 'Base-load plants run all day, fast units cover the peaks, and the schedule is built the day before.',
  src: [src('How PJM Schedules Generation to Meet Demand', 'three-priorities/keeping-the-lights-on/how-pjm-schedules-generation-to-meet-demand.aspx'), src('How PJM & Generators Continually Balance the Grid', 'three-priorities/keeping-the-lights-on/how-pjm-and-generators-continually-balance-the-grid.aspx')],
  stats: [{ id: 'when', label: 'When', icon: 'clock' }, { id: 'who', label: 'Units', icon: 'factory' }],
  legend: [['#cfc0e8', 'base load'], ['#f0c08f', 'intermediate'], ['#e5534b', 'peaking']],
  learn: [
    { t: 'A day ahead: forecast plus reserve', at: 0 }, { t: 'Base load generation', at: 1 }, { t: 'Fast-start units for peaks', at: 2 },
    { t: 'Cost order and the LMP', at: 3 }, { t: 'Reliability check after the market clears', at: 4 }, { t: 'Real time: 5-minute adjustments', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 0.6, 6.8);
    plant(s, 'base', 0.4, 0.4, { t: 'base load', icon: 'atom' }, { color: 'violet' });
    plant(s, 'mid', 3.2, 0.4, { t: 'intermediate gas', icon: 'flame' }, { color: 'orange' });
    s.cyl('peak', 6.6, 1.2, 0, 0.5, 0.9, 'red', { label: { t: 'fast-start peaker', icon: 'zap' } });
    s.water('hyd', 7.6, 3.0, 0, 1.6, 1.4, 0.4, { label: { t: 'hydro', icon: 'droplet' } });
    s.card('st', 'WHO SERVES WHICH PART OF THE DAY', stack, { w: 310, h: 170 });
    s.flow('sig', [[2.2, 6.8, 0.8], [1.1, 1.8, 0.8], [3.9, 1.8, 0.8], [6.6, 1.6, 0.8]], 'cash', { cls: 'slow' });
  },
  steps: [
    {
      short: 'Day ahead', tag: 'METHOD', title: 'Monday plans Tuesday',
      body: ['A day ahead (on Monday for Tuesday, say) PJM schedules the lowest-cost generation to meet forecast demand plus a reserve: supply not in use but quickly available if a unit is lost.',
        'Load serving entities bid in what they want to buy; generators offer how much they will supply and at what price.'],
      focus: ['pjm'], flows: ['sig'], stats: { when: 'day before' },
    },
    {
      short: 'Base load', tag: 'CONCEPT', title: 'Plants that run around the clock',
      body: ['Most scheduled power comes from units that normally run 24 hours a day, seven days a week: base load generation, typically nuclear and large coal plants.',
        'They are cheap to run per MWh but slow to start and stop, so they fill the bottom of the load curve.'],
      focus: ['base'], stats: { who: 'nuclear, large coal' },
    },
    {
      short: 'Peaks', tag: 'CONCEPT', title: 'Fast units for the humps',
      body: ['Load changes through the day, so running only base load would be uneconomic. For the peaks PJM uses units with short start-up and minimum run times: smaller fast-starting gas, hydro or oil units.',
        'Intermediate units, often gas combined-cycle plants, ramp up and down between the two.'],
      focus: ['peak', 'hyd', 'mid'], stats: { who: 'gas turbines, hydro, oil' },
    },
    {
      short: 'Cost order', tag: 'CONCEPT', title: 'Cheapest first, price rises with load',
      body: ['Operating cost depends on fuel type, efficiency and start-up costs. PJM uses the least expensive resources first.',
        'As demand climbs, more expensive units are called, which raises the wholesale price at each location: the locational marginal price (LMP).'],
      focus: ['base', 'mid', 'peak'], stats: { who: 'cheapest → costliest' },
    },
    {
      short: 'Reliability check', tag: 'METHOD', title: 'After the market, a second look',
      body: ['PJM clears the Day-Ahead Market from lowest- to highest-priced offers until forecast demand is met, then sends each cleared unit its schedule for the next day.',
        'Reliability engineers and dispatchers then check whether the cleared units satisfy reliability rules and the load forecast. If not, they schedule additional generators.'],
      focus: ['pjm', 'base', 'mid', 'peak', 'hyd'], flows: ['sig'], stats: { when: 'after DA clearing' },
    },
    {
      short: 'Real time', tag: 'METHOD', title: 'Then reality arrives',
      body: ['In the operating day PJM follows actual generation, demand and transmission and sends dispatch signals every five minutes. Generators may update offers up to 65 minutes before each hour.',
        'Committed units that follow instructions are compensated; units that deviate may be charged a penalty.'],
      callout: { k: 'key', t: 'Day-ahead builds the plan; real time corrects it. Lesson 05 shows how each is priced.' },
      focus: ['pjm', 'peak', 'mid'], flows: ['sig'], stats: { when: 'every 5 minutes' },
    },
  ],
};
