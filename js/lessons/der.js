import { table } from './cards.js';
import { homes, sub, towers, building, control, src } from './kit.js';

// From learn.pjm.com Distributed Energy Resources, Microgrids and the Advanced Technology Initiative brochure (VPPs, Order 2222).
export default {
  id: 'der', title: 'DER, Microgrids & VPPs', icon: 'sun', time: 8, level: 'Intermediate',
  tagline: 'Small generators behind the meter that PJM mostly can’t see, why that matters, and how aggregation brings them into the market.',
  src: [src('Distributed Energy Resources', 'energy-innovations/energy-storage/distributed-energy-resources.aspx'), src('Microgrids', 'energy-innovations/microgrids.aspx'), src('PJM’s Advanced Technology Initiative (PDF)', 'https://learn.pjm.com/-/media/about-pjm/exploring-tomorrows-grid/advanced-tech.ashx')],
  stats: [{ id: 'kind', label: 'DER type', icon: 'sun' }, { id: 'vis', label: 'Visible to PJM?', icon: 'map' }],
  legend: [['#e8a33a', 'power'], ['#7c63d0', 'data / control']],
  learn: [
    { t: 'What a DER is', at: 0 }, { t: 'Wholesale vs non-wholesale DER', at: 1 }, { t: 'Solar forecasts and situational awareness', at: 2 },
    { t: 'Ride-through and smart inverters', at: 3 }, { t: 'Microgrids', at: 4 }, { t: 'VPPs and FERC Order 2222', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 0.6, 0.6, { label: { t: 'PJM', icon: 'map' } });
    towers(s, 'tx', [[3.6, 1.2], [5.6, 1.2]]);
    sub(s, 'sub', 6.6, 2.6, { t: 'distribution substation', icon: 'zap' });
    homes(s, 'roof', 1.0, 5.6, { t: 'rooftop solar (not visible)', icon: 'sun' });
    homes(s, 'vpp', 4.6, 7.4, { t: '110-home battery VPP', icon: 'battery' }, { from: 5 });
    building(s, 'ci', 7.6, 5.6, { t: 'commercial DER in the market', icon: 'factory' }, { h: 1.2, color: 'teal' });
    s.box('mg', 0.6, 8.2, 0, 2.2, 1.2, 0.25, 'concrete', { label: { t: 'microgrid (can island)', icon: 'layers' }, from: 4 });
    s.flow('t', [[2.3, 1.2, 0.4], [3.6, 1.2, 2.6], [5.6, 1.2, 2.6], [6.8, 2.6, 0.5]], 'hv');
    s.flow('d1', [[6.8, 3.4, 0.3], [2.6, 5.6, 0.3]], 'electric'); s.flow('d2', [[7.4, 3.6, 0.3], [8.2, 5.6, 0.3]], 'electric', { cls: 'rev' });
    s.flow('ctl', [[2.0, 2.0, 1.0], [8.2, 5.6, 1.2]], 'light', { from: 1 });
    s.flow('agg', [[2.0, 2.0, 1.0], [5.4, 7.4, 1.0]], 'light', { from: 5 });
    s.card('ws', 'TWO KINDS OF DER', table(['', 'Wholesale', 'Non-wholesale'], [['In PJM markets?', 'yes', 'no'], ['PJM sees output?', 'yes', 'no, only size/location'], ['Amount', 'hundreds of MW', 'thousands of MW']], { cols: [12, 120, 200], W: 300 }), { w: 310, h: 104, from: 1, until: 1 });
  },
  steps: [
    {
      short: 'What', tag: 'CONCEPT', title: 'Generation at the edge of the grid',
      body: ['Distributed energy resources (DER) are small generators or storage units connected to the local distribution system, mostly on the customer’s side of the meter.',
        'They run on many fuels and range from a few kilowatts on a house, to a few hundred kilowatts on a business, up to about 20 MW. One megawatt powers about 800 homes.'],
      focus: ['roof', 'ci'], flows: ['d1', 'd2'], stats: { kind: 'kW to ~20 MW' },
    },
    {
      short: 'Visibility', tag: 'PROBLEM', title: 'Mostly invisible to PJM',
      body: ['Wholesale DER offer into PJM markets, so PJM sees their status; there are hundreds of megawatts of them. Most DER are non-wholesale: thousands of megawatts whose size and location PJM knows but whose day-to-day output it cannot see.',
        'The more DER in an area, the more they change what the transmission lines must carry.'],
      focus: ['roof', 'ci', 'pjm'], flows: ['ctl', 'd1', 'd2'], stats: { vis: 'wholesale yes, others no' },
    },
    {
      short: 'Awareness', tag: 'METHOD', title: 'Forecasting what you can’t see',
      body: ['A short-term solar forecast predicts output of non-wholesale solar from five minutes to a week ahead; a long-term forecast projects installations 15 years out from prices and policies.',
        'PJM’s Dispatch Interactive Map shows operators which DER sit near a substation, which can help in an emergency.'],
      focus: ['pjm', 'sub', 'roof'], flows: ['d1'], stats: { vis: 'estimated by forecast' },
    },
    {
      short: 'Ride-through', tag: 'PROBLEM', title: 'Staying connected through a blip',
      body: ['During a brief frequency or voltage disturbance, large generators must stay online and “ride through” to help fix it. Older 2003 standards made DER disconnect instead, for the safety of distribution workers.',
        'With lots of DER, many units tripping at once could worsen a disturbance. Newer standards and smart inverters let DER ride through like large generators.'],
      focus: ['roof', 'sub'], flows: ['d1'], stats: { kind: 'smart inverters' },
    },
    {
      short: 'Microgrids', tag: 'CONCEPT', title: 'A small grid that can island',
      body: ['A microgrid is a cluster of energy assets and loads controlled together. It can connect to the larger grid or operate as an island, which keeps power on during storms.',
        'At the Philadelphia Navy Yard, GE Grid Solutions, Penn State and others run a Microgrid Center of Excellence to improve microgrid controls.'],
      focus: ['mg'], stats: { kind: 'microgrid' },
    },
    {
      short: 'VPPs', tag: 'CONCEPT', title: 'Many small units acting as one',
      body: ['A virtual power plant (VPP) aggregates DER so they respond together, providing flexibility or generation. FERC Order 2222 (2020) required grid operators to let DER aggregations into wholesale markets; PJM designed its model with stakeholders.',
        'With Delmarva Power, PJM is studying a 110-home battery VPP on Maryland’s Elk Neck Peninsula (0.5 MW / 1.5 MWh) for ancillary services.'],
      focus: ['vpp', 'pjm'], flows: ['agg'], stats: { kind: 'VPP / DER aggregation', vis: 'yes, as an aggregate' },
    },
  ],
};
