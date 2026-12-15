import { smooth } from './common.js';
import { homes, control, building, src, fs } from './kit.js';

// From learn.pjm.com Plug-in Electric Vehicles, the "How Electric Vehicles Benefit the Grid" fact sheet (2026)
// and the Advanced Technology Initiative brochure. The load-shape chart is conceptual.
const X = (h) => 30 + h * 11, Y = (v) => 130 - v * 90;
const base = [.55, .5, .48, .47, .5, .58, .7, .78, .8, .8, .8, .82, .84, .86, .88, .9, .93, .97, .95, .88, .8, .72, .64, .58, .55];
const line = (arr, c, dash) => `<path d="${smooth(arr.map((v, h) => [X(h), Y(v)]))}" fill="none" stroke="${c}" stroke-width="2.4"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
const evChart = (managed) => `<path class="ax" d="M30,130H294M30,130V30"/>${line(base, '#9fb0a5', true)}
  ${line(base.map((v, h) => v + (managed ? (h <= 5 || h >= 23 ? 0.16 : 0) : (h >= 17 && h <= 21 ? 0.12 : 0))), managed ? '#3f8f55' : '#e5534b')}
  <text x="30" y="146">0h</text><text x="150" y="146">12h</text><text x="270" y="146">24h</text>
  <text x="34" y="26" style="font-size:9px;font-weight:700;fill:${managed ? '#3f8f55' : '#e5534b'}">${managed ? 'charging overnight fills the valley' : 'charging at 6 p.m. raises the peak'}</text><text x="190" y="${Y(.5)}" style="font-size:8.5px">dashed: no EVs</text>`;

export default {
  id: 'evs', title: 'Electric Vehicles & the Grid', icon: 'car', time: 6, level: 'Beginner',
  tagline: 'When EVs charge matters more than how many there are, and some can even sell power back.',
  src: [src('Plug-in Electric Vehicles', 'energy-innovations/plug-in-electric.aspx'), fs('How Electric Vehicles Benefit the Grid', 'electric-vehicles-and-the-grid-fact-sheet')],
  stats: [{ id: 'mode', label: 'Charging mode', icon: 'car' }, { id: 'eff', label: 'Grid effect', icon: 'gauge' }],
  legend: [['#e8a33a', 'charging'], ['#6f9a3c', 'payments']],
  learn: [{ t: 'BEVs and PHEVs', at: 0 }, { t: 'Why off-peak charging helps', at: 1 }, { t: 'Managed charging and renewables', at: 2 }, { t: 'Vehicle-to-grid and regulation', at: 3 }, { t: 'How big EV load gets', at: 4 }],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 0.6, 0.6, { label: { t: 'PJM regulation signal', icon: 'gauge' } });
    homes(s, 'home', 0.8, 6.6, { t: 'home charging', icon: 'house' });
    for (let i = 0; i < 4; i++) s.box('bus', 5.4 + i * 1.0, 6.8, 0, 0.8, 2.2, 0.9, 'yellow', { k: 30 + i });
    s.label('bus:l', 7.0, 7.9, 0.9, { t: 'school bus fleet = a big battery', icon: 'car' });
    building(s, 'ud', 7.2, 0.6, { t: 'University of Delaware V2G', icon: 'landmark' }, { h: 1.2, color: 'teal' });
    s.flow('ch', [[2.2, 2.0, 0.4], [1.6, 6.6, 0.4]], 'electric');
    s.flow('v2g', [[7.0, 6.8, 0.4], [2.2, 1.6, 0.4]], 'electric', { from: 3 });
    s.flow('sig', [[2.2, 1.2, 1.2], [7.2, 1.2, 1.2]], 'light', { from: 3 });
    s.flow('pay', [[2.2, 1.8, 0.3], [6.0, 6.8, 0.3]], 'cash', { from: 3 });
    s.card('peak', 'EVENING CHARGING (CONCEPTUAL)', evChart(false), { w: 310, h: 156, from: 1, until: 1 });
    s.card('valley', 'OFF-PEAK CHARGING (CONCEPTUAL)', evChart(true), { w: 310, h: 156, from: 2, until: 2 });
  },
  steps: [
    {
      short: 'Types', tag: 'CONCEPT', title: 'Two kinds of plug-in vehicle',
      body: ['A battery electric vehicle runs only on a large rechargeable battery. A plug-in hybrid has a gasoline engine and a smaller battery. Both are plug-in electric vehicles (PEVs).',
        'Charging one can draw, in some cases, about half the power of a whole home.'],
      focus: ['home'], flows: ['ch'], stats: { mode: 'BEV, PHEV' },
    },
    {
      short: 'Timing', tag: 'PROBLEM', title: 'When you plug in matters',
      body: ['If everyone plugs in after work, EVs add to the evening peak, the costliest time to serve.',
        'Charging off-peak, currently nights and weekends, narrows the gap between peak and off-peak demand so power plants run more steadily and efficiently.'],
      focus: ['home'], flows: ['ch'], stats: { mode: 'unmanaged', eff: 'adds to peak' },
    },
    {
      short: 'Managed', tag: 'METHOD', title: 'Charge when power is cheap and clean',
      body: ['GM and OnStar tested charging a fleet of Chevrolet Volts based on PJM’s real-time “percentage of renewables” signal. Wind output in PJM generally peaks between 10 p.m. and 6 a.m., when prices are also low.',
        'Owners save money and help the grid.'],
      focus: ['home', 'pjm'], flows: ['ch'], stats: { mode: 'managed', eff: 'fills the overnight valley' },
    },
    {
      short: 'V2G', tag: 'CONCEPT', title: 'Cars that sell power back',
      body: ['Vehicle-to-grid (V2G) lets an EV discharge to the grid. Since 2007 PJM has worked with the University of Delaware: electric BMW Minis followed PJM’s regulation signal and earned about $100 a month each.',
        'A fleet, such as school buses, aggregated as one resource can act as a big battery for frequency regulation. PJM and Delmarva Power are now testing V2G with Ford Mustang Mach-E vehicles and new AC standards.'],
      focus: ['bus', 'ud', 'pjm'], flows: ['v2g', 'sig', 'pay'], stats: { mode: 'vehicle-to-grid', eff: 'regulation service' },
    },
    {
      short: 'Scale', tag: 'NUMBERS', title: 'Millions more EVs',
      body: ['PJM has included EVs in its load forecast since 2020. It projects EVs reaching about 29,000 MW of peak load by 2046, about 7% of peak and 9% of energy.',
        'Managed charging and V2G decide whether that load strains the grid or helps balance it.'],
      focus: ['home', 'bus'], flows: ['ch'], stats: { eff: '~29,000 MW of peak by 2046' },
    },
  ],
};
