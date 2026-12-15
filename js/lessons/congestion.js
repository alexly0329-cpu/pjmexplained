import { plant, towers, building, homes, src, fs } from './kit.js';

// From learn.pjm.com "Managing Heavy Electricity Use Areas" and the Transmission Congestion fact sheet (July 2026).
export default {
  id: 'congestion', title: 'Congestion: Traffic to the Beach', icon: 'tower', time: 6, level: 'Beginner',
  tagline: 'Cheap power in the west, big cities in the east, and a highway that fills up on hot days.',
  src: [src('Managing Heavy Electricity Use Areas', 'three-priorities/keeping-the-lights-on/managing-heavy-electricity-use.aspx'), fs('Transmission Congestion Can Increase Costs', 'congestion-fact-sheet')],
  stats: [{ id: 'line', label: 'West→east lines', icon: 'tower' }, { id: 'east', label: 'East price', icon: 'cash' }, { id: 'act', label: 'PJM action', icon: 'cog' }],
  legend: [['#e8a33a', 'low-cost western power'], ['#e5534b', 'higher-cost local power']],
  learn: [
    { t: 'Where cheap supply and big load sit', at: 0 }, { t: 'The beach-traffic analogy', at: 1 },
    { t: 'What-if checks on interfaces', at: 2 }, { t: 'Redispatch: running costlier local units', at: 3 },
    { t: 'Congestion is economic, not a blackout', at: 4 }, { t: 'Long-term fixes: transmission and FTRs', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    plant(s, 'west', 0.3, 0.6, { t: 'low-cost western plants', icon: 'factory' }, { color: 'orange' });
    plant(s, 'west2', 0.5, 2.6, null, { color: 'orange' });
    towers(s, 'tx', [[3.2, 2.2], [4.8, 3.6], [6.2, 5.0]]);
    s.label('tx:l', 4.8, 3.6, 3.3, { t: 'west → east interface', icon: 'tower' }, {});
    s.poly('jam', [[3.0, 2.0, 2.7], [6.4, 5.2, 2.7], [6.4, 5.4, 2.7], [3.0, 2.2, 2.7]], '#e5534b', { from: 1, until: 3, k: 40, style: 'opacity:.75' });
    building(s, 'city', 7.4, 6.6, { t: 'eastern load centers', icon: 'factory' }, { w: 1.6, d: 1.4, h: 2.4 });
    homes(s, 'home', 3.6, 7.6, null);
    plant(s, 'east', 7.8, 2.0, { t: 'costlier eastern unit', icon: 'flame' }, { color: 'red', from: 3 });
    s.flow('f1', [[1.8, 1.3, 0.4], [3.2, 2.2, 2.6], [6.2, 5.0, 2.6], [7.6, 6.6, 0.6]], 'hv');
    s.flow('f2', [[6.2, 5.0, 2.6], [5.5, 7.6, 0.3]], 'ac');
    s.flow('f3', [[8.6, 3.3, 0.4], [8.2, 6.6, 0.6]], 'hv', { from: 3, cls: 'fast' });
  },
  steps: [
    {
      short: 'Geography', tag: 'CONCEPT', title: 'Cheap power west, big load east',
      body: ['Many of PJM’s heaviest-use population centers are in the east. Much of the lower-cost generation is in the west.',
        'As demand rises, PJM turns up the western plants first, and power flows west to east across the high-voltage grid.'],
      flows: ['f1', 'f2'], focus: ['west', 'west2', 'city', 'tx'], stats: { line: 'flowing freely', east: 'low', act: 'dispatch cheapest' },
    },
    {
      short: 'Beach traffic', tag: 'CONCEPT', title: 'Everyone heading to the beach',
      body: ['Picture the interstate east to the beach on a summer day. As more cars head east, traffic backs up. Close the interstate and the side roads overload.',
        'On the grid, west-to-east flows can reach the limits of the transmission lines. Pushed past them, the result could be widespread outages or even a blackout.'],
      flows: ['f1', 'f2'], focus: ['tx', 'jam'], stats: { line: 'near its limit' },
    },
    {
      short: 'What-if', tag: 'METHOD', title: 'Counting cars at the on-ramps',
      body: ['PJM monitors groupings of transmission facilities, called interfaces, and checks actual flows against limits.',
        'A program simulates losing a line, transformer or generator to see if the rest would overload. Like posting counters on beach routes and imagining an accident on each, PJM caps flows so one loss cannot cause gridlock.'],
      focus: ['tx', 'jam'], flows: ['f1'], stats: { act: 'limit flow with margin for a loss' },
    },
    {
      short: 'Redispatch', tag: 'METHOD', title: 'Run a costlier unit on the other side',
      body: ['To keep lines from overloading, PJM uses generation that costs more but sits on the load side of the constraint. This is redispatch: cars diverted to longer routes that burn more fuel.',
        'The fact sheet’s version: at a crowded county fair, managers pay extra for a bounce house to shorten the lines.'],
      callout: { k: 'key', t: 'The grid must balance every instant, so PJM cannot wait for cheap power to “catch up.” It buys the expensive local power now.' },
      focus: ['east', 'city', 'tx'], flows: ['f1', 'f3'], stats: { east: 'higher', act: 'redispatch around the constraint' },
    },
    {
      short: 'Economic', tag: 'CONCEPT', title: 'A cost problem, not a blackout',
      body: ['Congestion is when the lowest-cost power cannot flow freely to an area and higher-priced power is needed instead. Hot days, heavy line loading or a line tripping out can all cause it.',
        'It is an economic effect, not necessarily a reliability one: enough generation exists. But persistent congestion can push costs into monthly bills.'],
      focus: ['city', 'east'], flows: ['f3', 'f2'], stats: { east: 'higher than west' },
    },
    {
      short: 'Fixes', tag: 'TRADE-OFF', title: 'Build roads, or buy insurance',
      body: ['Long term, PJM and stakeholders plan transmission upgrades to relieve congestion. Upgrades over the past 10 years cut annual congestion costs by $1.4 billion.',
        'Short term, market participants hedge with Financial Transmission Rights, insurance-like contracts valued on day-ahead congestion prices.'],
      callout: { k: 'know', t: 'Congestion is also why prices differ by location. Lessons “LMP” and “FTRs” cover the price math.' },
      focus: ['tx'], flows: ['f1', 'f2'], stats: { act: 'plan upgrades; offer FTRs' },
    },
  ],
};
