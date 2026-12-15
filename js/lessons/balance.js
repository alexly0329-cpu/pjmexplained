import { list } from './cards.js';
import { plant, homes, building, control, towers, src, fs } from './kit.js';

// From learn.pjm.com "How PJM & Generators Continually Balance the Grid", "Keeping the Lights On",
// and the Power in Balance and What Happens in the Control Room fact sheets (2026).
export default {
  id: 'balance', title: 'Balancing the Grid', icon: 'gauge', time: 7, level: 'Beginner',
  tagline: 'Supply must equal demand every instant. How the control room keeps 60 Hz with a signal every five minutes.',
  src: [src('How PJM & Generators Continually Balance the Grid', 'three-priorities/keeping-the-lights-on/how-pjm-and-generators-continually-balance-the-grid.aspx'), fs('Power in Balance', 'power-in-balance-fact-sheet'), fs('What Happens in the Control Room', 'what-happens-in-the-control-room-fact-sheet')],
  stats: [{ id: 'hz', label: 'Frequency', icon: 'gauge' }, { id: 'cad', label: 'Cadence', icon: 'clock' }, { id: 'act', label: 'Operator action', icon: 'cog' }],
  legend: [['#e8a33a', 'power'], ['#6f9a3c', 'dispatch signal']],
  learn: [
    { t: 'Why supply must equal demand instantly', at: 0 }, { t: 'What the control room watches', at: 1 },
    { t: 'The 5-minute dispatch signal', at: 2 }, { t: 'Forced outages and reserves', at: 3 },
    { t: '“What-if” contingency analysis', at: 4 }, { t: 'People: training, backup room, meteorologist', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 3.9, 3.9);
    plant(s, 'g1', 0.4, 0.4, { t: 'online generator', icon: 'factory' }, { color: 'orange' });
    plant(s, 'g2', 2.6, 0.4, { t: 'tripped unit', icon: 'factory' }, { color: 'red', from: 3, until: 3 });
    plant(s, 'g2b', 2.6, 0.4, null, { color: 'orange', until: 2 });
    plant(s, 'g2c', 2.6, 0.4, null, { color: 'orange', from: 4 });
    plant(s, 'res', 7.8, 0.6, { t: 'reserve: ramps up', icon: 'battery' }, { color: 'teal' });
    towers(s, 'tx', [[5.6, 1.6]]);
    homes(s, 'home', 0.6, 7.4, { t: 'demand', icon: 'house' });
    building(s, 'biz', 7.6, 7.0, null, { h: 1.6 });
    s.flow('p1', [[1.9, 1.1, 0.3], [5.6, 1.6, 2.6], [8.2, 7.0, 0.3]], 'hv');
    s.flow('p2', [[4.1, 1.1, 0.3], [5.6, 1.6, 2.6]], 'hv');
    s.flow('p3', [[7.8, 1.6, 0.3], [5.6, 1.6, 2.6]], 'hv', { cls: 'fast' });
    s.flow('p4', [[5.6, 1.6, 2.6], [2.5, 7.4, 0.3]], 'ac');
    s.flow('sig1', [[4.0, 4.0, 1.0], [1.2, 1.8, 1.0]], 'cash');
    s.flow('sig2', [[4.6, 3.9, 1.0], [3.3, 1.8, 1.0]], 'cash');
    s.flow('sig3', [[5.7, 3.9, 1.0], [8.4, 2.0, 1.0]], 'cash');
    s.card('ops', 'SYSTEM OPERATORS', list([['Boost or lower generation', 'keep supply = demand'], ['Watch lines for overload', 'stay within safe limits'], ['Analyze what could go wrong', 'thousands of what-ifs a day'], ['Use weather forecasts', 'a PJM meteorologist'], ['Train 8 weeks a year', 'simulations and drills']], { gap: 27 }), { w: 300, h: 168, from: 5, until: 5 });
  },
  steps: [
    {
      short: 'Instant balance', tag: 'CONCEPT', title: 'Made and used in the same instant',
      body: ['Electricity must be produced and consumed on demand, the instant it is needed, and it can barely be stored. So the power sent onto the grid must match customer demand at every moment.',
        'When the two match, the grid runs at 60 cycles per second (60 Hz), the North American standard. Too little supply and frequency sags; too much and it rises.'],
      callout: { k: 'key', t: 'Balance has a third weight: cost. PJM calls on the lowest-cost generation first, within safe transmission limits.' },
      flows: ['p1', 'p2', 'p4'], stats: { hz: '60 Hz', act: 'match supply to demand' },
    },
    {
      short: 'Control room', tag: 'CONCEPT', title: 'The nerve center',
      body: ['Dispatchers watch the grid 24/7 from PJM’s control centers. Computers take data from hundreds of thousands of points every four seconds and can recalculate the whole system within a minute.',
        'Dispatchers see conditions and predict what will be needed over the next two hours. They also watch neighbors in New York, the South and the Midwest, whose problems can spill over.'],
      focus: ['pjm'], stats: { cad: 'data every 4 s; 2-hour look-ahead' },
    },
    {
      short: '5-min signal', tag: 'METHOD', title: 'A dispatch signal every five minutes',
      body: ['Every five minutes PJM sends a secure electronic signal to market operations centers, which pass it to each plant: how many megawatts to produce now.',
        'Generators are expected to follow it. Ignoring dispatch instructions can bring financial penalties.'],
      focus: ['pjm', 'g1', 'g2b', 'res'], flows: ['sig1', 'sig2', 'sig3', 'p1', 'p2', 'p4'], stats: { cad: 'signal every 5 min', act: 'set MW per plant' },
    },
    {
      short: 'Forced outage', tag: 'PROBLEM', title: 'A unit trips offline',
      body: ['However good the planning, equipment fails. A generator that suddenly stops is a “forced outage,” and the grid is instantly short.',
        'Dispatchers always hold reserves to fill the gap. One way is to ask generators already online but below full output to ramp up.'],
      callout: { k: 'know', t: 'PJM must meet or exceed federally required reserve levels so one failure, or a heat wave, does not cause outages.' },
      focus: ['g2', 'res', 'pjm'], flows: ['sig3', 'p1', 'p3', 'p4'], stats: { hz: 'dips, then recovers', act: 'deploy reserves' },
    },
    {
      short: 'What-if', tag: 'METHOD', title: 'Planning for the next failure',
      body: ['PJM computers run “what-if” scenarios all day: they simulate losing each line, transformer or generator and check whether the rest of the grid would overload.',
        'If a single loss would cause trouble, operators reposition generation in advance. Engineers study thousands of these cases daily, from extreme weather to multiple equipment failures.'],
      focus: ['tx', 'pjm'], flows: ['p1', 'p2'], stats: { act: 'pre-position for contingencies' },
    },
    {
      short: 'People', tag: 'CONCEPT', title: 'The air traffic controllers',
      body: ['PJM’s operators direct power for about one-fifth of the U.S. They train eight weeks every year, including simulations and grid exercises, to make good decisions under stress.',
        'The Valley Forge control room can shift seamlessly to a second control room that runs in parallel at all times. A staff meteorologist feeds weather into every plan.'],
      focus: ['pjm'], stats: { act: '24/7, two parallel control rooms' },
    },
  ],
};
