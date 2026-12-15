import { bars, table } from './cards.js';
import { plant, building, control, src, fs } from './kit.js';

// From learn.pjm.com "Buying & Selling Energy" and the "Understanding the Differences Among PJM’s Markets" fact sheet (April 2026).
export default {
  id: 'markets', title: 'PJM’s Markets at a Glance', icon: 'layers', time: 6, level: 'Beginner',
  tagline: 'Energy, capacity and ancillary services: three markets on three time scales, and what share of the wholesale bill each makes up.',
  src: [src('Buying & Selling Energy', 'three-priorities/buying-and-selling-energy.aspx'), fs('Understanding the Differences Among PJM’s Markets', 'understanding-the-difference-among-pjms-markets')],
  stats: [{ id: 'mkt', label: 'Market', icon: 'layers' }, { id: 'horizon', label: 'Time horizon', icon: 'clock' }, { id: 'share', label: 'Share of wholesale cost (2025)', icon: 'chart' }],
  legend: [['#f0c08f', 'energy'], ['#cfc0e8', 'capacity'], ['#9fdcd3', 'ancillary']],
  learn: [
    { t: 'One goal: match supply to demand at least cost', at: 0 }, { t: 'Energy market: today and tomorrow', at: 1 },
    { t: 'Capacity market: three years out (parking lot)', at: 2 }, { t: 'Ancillary services: seconds to minutes', at: 3 }, { t: 'How the wholesale bill splits', at: 4 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'pjm', 3.8, 3.8, { label: { t: 'PJM markets', icon: 'chart' } });
    plant(s, 'en', 0.4, 0.4, { t: 'Energy: MWh now and tomorrow', icon: 'zap' }, { color: 'orange' });
    s.box('cap', 6.6, 0.6, 0, 2.6, 1.8, 0.12, 'concrete', { label: { t: 'Capacity: spaces reserved for peak', icon: 'gauge' } });
    for (let i = 0; i < 6; i++) s.box('cap', 6.75 + (i % 3) * 0.85, 0.75 + Math.floor(i / 3) * 0.85, 0.12, 0.5, 0.6, 0.35, i < 2 ? 'blue' : 'white', { k: 20 + i });
    s.cyl('anc', 1.4, 7.6, 0, 0.55, 0.8, 'teal', { label: { t: 'Ancillary: fine-tune 60 Hz', icon: 'gauge' } });
    building(s, 'lse', 7.2, 7.0, { t: 'utilities / suppliers buy', icon: 'house' }, { h: 1.4, color: 'teal' });
    s.flow('e', [[1.9, 1.2, 0.3], [4.0, 3.9, 0.3]], 'hv'); s.flow('c', [[7.6, 2.4, 0.2], [5.4, 3.9, 0.3]], 'hv', { cls: 'slow' });
    s.flow('a', [[1.9, 7.6, 0.3], [4.0, 5.2, 0.3]], 'hv', { cls: 'fast' }); s.flow('m', [[5.6, 5.2, 0.3], [7.6, 7.0, 0.3]], 'cash');
    s.card('split', 'WHOLESALE COST BY COMPONENT, 2025', bars([{ label: 'Energy', value: 58, color: '#f0c08f' }, { label: 'Capacity', value: 16, color: '#cfc0e8' }, { label: 'Ancillary', value: 3, color: '#9fdcd3' }, { label: 'Transmission, other', value: 23, color: '#e4e0d8' }], { w: 300, labelW: 108, max: 60, fmt: (v) => `~${v}%`, note: 'PJM fact sheet, April 2026; “other” is the remainder.' }), { w: 310, h: 150, from: 4, until: 4 });
    s.card('cmp', 'THREE MARKETS', table(['Market', 'Buys', 'Horizon'], [['Energy', 'MWh of electricity', 'next day, 5-minute'], ['Capacity', 'MW committed for peak', '~3 years ahead'], ['Ancillary', 'regulation, reserves', 'seconds to 30 min']], { cols: [12, 80, 196], W: 300 }), { w: 310, h: 104, from: 0, until: 0 });
  },
  steps: [
    {
      short: 'Three markets', tag: 'CONCEPT', title: 'Same job, different clocks',
      body: ['PJM runs several competitive wholesale markets: Energy, Capacity and Ancillary Services. Each matches supply to demand, but on a different time scale and for a different system need.',
        'Some buy energy for today or tomorrow; one makes sure enough resources exist three years out; others reward tiny, fast changes that hold frequency steady. Together they set the wholesale price of electricity.'],
      callout: { k: 'key', t: 'PJM ensures open, fair and equitable access for every participant. That is what makes the results competitive.' },
      focus: ['pjm'], flows: ['e', 'c', 'a', 'm'], stats: { mkt: 'energy · capacity · ancillary' },
    },
    {
      short: 'Energy', tag: 'CONCEPT', title: 'Energy: the big one',
      body: ['The Energy Market buys electricity to meet demand in real time and the next day. It works much like a stock exchange: PJM matches bids to buy with offers to sell.',
        'It has two parts, the Day-Ahead and Real-Time markets. It is by far the largest share of wholesale cost.'],
      focus: ['en', 'pjm'], flows: ['e', 'm'], stats: { mkt: 'Energy', horizon: 'day ahead + every 5 min', share: '~58%' },
    },
    {
      short: 'Capacity', tag: 'CONCEPT', title: 'Capacity: the Black Friday parking lot',
      body: ['A store builds enough parking for its busiest day, Black Friday, so many spaces sit empty most of the year. Capacity is the grid’s parking lot: resources committed to be available at peak, especially in emergencies.',
        'PJM’s capacity market, the Reliability Pricing Model (RPM), buys those commitments about three years ahead through an annual auction.'],
      focus: ['cap', 'pjm'], flows: ['c'], stats: { mkt: 'Capacity (RPM)', horizon: '~3 years ahead', share: '~16%' },
    },
    {
      short: 'Ancillary', tag: 'CONCEPT', title: 'Ancillary: keeping the pulse at 60 Hz',
      body: ['Because power is used the instant it is made, dispatchers need fast helpers. Regulation corrects small second-to-second mismatches; reserves cover the sudden loss of a large generator within 10 or 30 minutes.',
        'These ancillary services are a small but vital part of the bill.'],
      focus: ['anc', 'pjm'], flows: ['a'], stats: { mkt: 'Regulation + reserves', horizon: 'seconds to 30 min', share: '~3%' },
    },
    {
      short: 'The split', tag: 'NUMBERS', title: 'Where the wholesale dollar goes',
      body: ['In 2025 energy made up about 58% of wholesale electricity cost, capacity about 16% and ancillary services about 3%. The rest is mostly transmission and other charges.',
        'Wholesale cost is then one part of your retail bill, alongside your utility’s distribution charges.'],
      callout: { k: 'know', t: 'Capacity’s share jumped after the 2025/26 and 2026/27 auctions cleared at record prices. Shares move year to year.' },
      focus: ['lse'], flows: ['m'], stats: { share: '58 / 16 / 3%' },
    },
  ],
};
