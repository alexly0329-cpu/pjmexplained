import { bars } from './cards.js';
import { plant, towers, building, src, fs } from './kit.js';

// From learn.pjm.com Locational Marginal Pricing and the "LMP Supports Competitive Wholesale Power Markets" fact sheet (2025).
// Node prices are illustrative.
export default {
  id: 'lmp', title: 'Locational Marginal Price', icon: 'map', time: 8, level: 'Intermediate',
  tagline: 'One price per place: energy plus congestion plus losses. The taxi meter of the grid.',
  src: [src('Locational Marginal Pricing', 'three-priorities/buying-and-selling-energy/lmp.aspx'), fs('LMP Supports Competitive Wholesale Power Markets', 'lmp-supports-competitive-wholesale-power-markets')],
  stats: [{ id: 'a', label: 'LMP at west node A', icon: 'map' }, { id: 'b', label: 'LMP at east node B', icon: 'map' }, { id: 'why', label: 'Difference from', icon: 'tower' }],
  legend: [['#f0c08f', 'energy'], ['#e5534b', 'congestion'], ['#9fb0a5', 'losses']],
  learn: [
    { t: 'What “locational” and “marginal” mean', at: 0 }, { t: 'The taxi analogy', at: 1 }, { t: 'Component 1: generation (energy)', at: 1 },
    { t: 'Component 2: congestion', at: 2 }, { t: 'Component 3: losses', at: 3 }, { t: 'Nodes, zones and hubs', at: 4 }, { t: 'Why LMP guides investment', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    plant(s, 'cheap', 0.4, 0.6, { t: 'node A: cheap generation', icon: 'factory' }, { color: 'orange' });
    towers(s, 'tx', [[3.4, 2.4], [5.2, 4.2]]);
    s.label('tx:l', 4.3, 3.3, 3.2, { t: 'line at its limit', icon: 'tower' }, { from: 2, until: 2 });
    building(s, 'city', 7.4, 6.4, { t: 'node B: city load', icon: 'factory' }, { w: 1.6, d: 1.4, h: 2.2 });
    plant(s, 'local', 7.8, 2.2, { t: 'costlier local unit', icon: 'flame' }, { color: 'red', from: 2 });
    s.flow('f', [[1.9, 1.3, 0.4], [3.4, 2.4, 2.7], [5.2, 4.2, 2.7], [7.6, 6.4, 0.6]], 'hv');
    s.flow('f2', [[8.6, 3.5, 0.4], [8.2, 6.4, 0.6]], 'hv', { from: 2 });
    const comp = (e, c, l) => bars([{ label: 'A: energy', value: e, color: '#f0c08f' }, { label: 'B: energy', value: e, color: '#f0c08f' }, { label: 'B: + congestion', value: c, color: '#e5534b' }, { label: 'B: + losses', value: l, color: '#c9ccd1' }], { w: 300, labelW: 104, max: 40, fmt: (v) => `$${v.toFixed(2)}` });
    s.card('c2', 'LMP = ENERGY + CONGESTION + LOSSES', comp(30, 15, 0) + '<text x="12" y="150" style="font-size:9px;font-weight:700;fill:var(--ink)">A = $30.00 · B = $45.00</text>', { w: 310, h: 162, from: 2, until: 2 });
    s.card('c3', 'LMP = ENERGY + CONGESTION + LOSSES', comp(30, 15, 1.5) + '<text x="12" y="150" style="font-size:9px;font-weight:700;fill:var(--ink)">A = $30.00 · B = $46.50</text>', { w: 310, h: 162, from: 3, until: 3 });
  },
  steps: [
    {
      short: 'The idea', tag: 'CONCEPT', title: 'A price for every place',
      body: ['PJM uses locational marginal pricing (LMP) to price energy bought and sold in its market and to price transmission congestion. “Marginal” means the cost of serving one more megawatt; “locational” means it is calculated for each point on the grid.',
        'LMP is the cost of making and delivering electricity at each location on the bulk power system, calculated day-ahead (hourly) and in real time (every five minutes).'],
      focus: ['cheap', 'city'], flows: ['f'], stats: { a: '$30', b: '$30', why: 'nothing yet: no congestion' },
    },
    {
      short: 'Taxi ride', tag: 'CONCEPT', title: 'A taxi fare for megawatts',
      body: ['PJM compares LMP to a taxi ride. In light traffic the fare is consistent and predictable: no congestion, so the price is nearly the same everywhere.',
        'The first component is generation cost: the offer of the marginal generator, driven mostly by fuel. With no constraints, A and B both pay $30.'],
      focus: ['cheap', 'tx', 'city'], flows: ['f'], stats: { a: '$30', b: '$30', why: 'energy only' },
    },
    {
      short: 'Congestion', tag: 'METHOD', title: 'Heavy traffic raises the fare',
      body: ['As demand rises, lines and substations hit their limits, or equipment is out for repair. PJM must run a costlier generator near the city instead of sending more cheap power.',
        'That added cost is the congestion component. Node B now pays $15 more than node A.'],
      callout: { k: 'key', t: 'LMP differences between two places are the price of the transmission constraint between them.' },
      focus: ['tx', 'local', 'city'], flows: ['f', 'f2'], stats: { b: '$45', why: '+$15 congestion' },
    },
    {
      short: 'Losses', tag: 'METHOD', title: 'Some power turns into heat',
      body: ['Moving power heats the wires; the U.S. loses about 5% of electricity this way on average. LMP includes a component for the cost of those losses at each node.',
        'Here node B, far from the generator, picks up $1.50 of losses. Final LMPs: A = $30.00, B = $46.50.'],
      focus: ['tx', 'city'], flows: ['f', 'f2'], stats: { b: '$46.50', why: 'congestion + losses' },
    },
    {
      short: 'Nodes & hubs', tag: 'CONCEPT', title: 'Thousands of pricing nodes',
      body: ['LMPs are computed for thousands of pricing nodes across PJM’s grid; the 2026 markets fact sheet counts more than 10,000 in real time. They are rolled up into transmission zones and trading hubs, shown on PJM’s LMP map.',
        'Day-ahead LMPs use demand bids from load serving entities and financial participants; real-time LMPs use actual operating conditions.'],
      focus: ['cheap', 'city', 'local'], flows: ['f'], stats: { why: 'nodes → zones → hubs' },
    },
    {
      short: 'Signals', tag: 'TRADE-OFF', title: 'Prices that tell you where to build',
      body: ['Over time LMP patterns guide investment: new generators look at high-price areas, new customers at low-price areas, and persistent congestion points to where new transmission pays off.',
        'Introduced at PJM in 1998, LMP has become a global standard for electricity markets.'],
      focus: ['city', 'tx', 'cheap'], flows: ['f', 'f2'], stats: { why: 'investment signal' },
    },
  ],
};
