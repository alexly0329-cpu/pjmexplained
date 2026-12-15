import { bars } from './cards.js';
import { plant, homes, building, src, fs, PJ } from './kit.js';

// From learn.pjm.com/electricity-basics/benefits-of-pjm-membership and the "Value of PJM" fact sheet.
export default {
  id: 'pooling', title: 'Why Pool Power?', icon: 'users', time: 6, level: 'Beginner',
  tagline: 'Three utilities wired themselves together in 1927. Here is what sharing a grid buys, in dollars.',
  src: [src('Benefits of PJM Membership', 'electricity-basics/benefits-of-pjm-membership.aspx'), src('The Value of PJM (PDF)', '-/media/DotCom/about-pjm/the-value-of-pjm.pdf', PJ)],
  stats: [{ id: 'idea', label: 'Idea', icon: 'sparkle' }, { id: 'save', label: 'Annual value', icon: 'cash' }],
  legend: [['#e8a33a', 'shared power'], ['#6f9a3c', 'savings']],
  learn: [
    { t: 'The world’s first continuing power pool', at: 0 }, { t: 'Interconnection as a two-way street', at: 1 },
    { t: 'Diversity: peaks happen at different times', at: 2 }, { t: 'Open access and a seat at the table', at: 3 },
    { t: 'Where the ~$5 billion a year comes from', at: 4 }, { t: 'NERC, ISOs and RTOs', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    plant(s, 'a', 0.5, 0.6, { t: 'utility A', icon: 'factory' }, { color: 'orange' });
    plant(s, 'b', 7.6, 0.8, { t: 'utility B', icon: 'factory' }, { color: 'teal' });
    plant(s, 'c', 4.0, 6.8, { t: 'utility C', icon: 'factory' }, { color: 'violet' });
    homes(s, 'ha', 0.4, 3.4, null);
    building(s, 'hb', 8.0, 4.0, null, { h: 1.6 });
    homes(s, 'hc', 6.6, 7.6, null);
    s.flow('ab', [[2.0, 1.2, 0.3], [7.6, 1.4, 0.3]], 'hv');
    s.flow('ba', [[7.6, 1.8, 0.3], [2.0, 1.6, 0.3]], 'hv', { from: 1 });
    s.flow('bc', [[8.2, 2.1, 0.3], [5.2, 6.8, 0.3]], 'hv', { from: 1 });
    s.flow('ca', [[4.2, 6.8, 0.3], [1.2, 1.9, 0.3]], 'hv', { from: 1 });
    s.card('val', 'VALUE OF PJM, $ PER YEAR', bars([
      { label: 'congestion relief', value: 1400 }, { label: 'smaller reserves', value: 1250 },
      { label: 'newer plants', value: 1100 }, { label: 'regional dispatch', value: 990 }, { label: 'demand response', value: 310, color: '#9fdcd3' },
    ], { w: 300, labelW: 104, fmt: (v) => v >= 1000 ? `$${(v / 1000).toFixed(2)}B` : v === 310 ? '$265–355M' : `$${v}M`, note: 'PJM estimate, “Value of PJM” fact sheet. Total ≈ $5B.' }), { w: 310, h: 172, from: 4, until: 4 });
  },
  steps: [
    {
      short: '1927', tag: 'CONCEPT', title: 'The first continuing power pool',
      body: ['PJM began in 1927 when three utilities in Pennsylvania and New Jersey saw they could save money by sharing their generating resources. They formed the world’s first continuing power pool.',
        'They linked their systems with high-voltage transmission lines, creating an interconnection of resources.'],
      focus: ['a', 'b'], flows: ['ab'], stats: { idea: 'share generators' },
    },
    {
      short: 'Two-way street', tag: 'CONCEPT', title: 'Many roads, both directions',
      body: ['Interconnection works like a two-way street: those connected can send resources back and forth as needed.',
        'With many members the grid becomes a road network. Power has many paths from where it is available to where it is needed, so one broken road does not strand a town.'],
      focus: ['a', 'b', 'c'], flows: ['ab', 'ba', 'bc', 'ca'], stats: { idea: 'many paths' },
    },
    {
      short: 'Diversity', tag: 'CONCEPT', title: 'Not everyone peaks at once',
      body: ['If one area runs short, resources can be brought in from another, even far away. A large footprint adds diversity: peaks differ by location, by time of day and by season.',
        'So generators in one area can cover another area’s peak. A zone running alone would need a much larger reserve margin of its own.'],
      callout: { k: 'key', t: 'Pooling is insurance. Sharing one reserve across 13 states costs less than every utility keeping its own spare plants.' },
      focus: ['ha', 'hb', 'hc'], flows: ['ab', 'ba', 'bc', 'ca'], stats: { idea: 'shared reserves' },
    },
    {
      short: 'Open access', tag: 'CONCEPT', title: 'Fair access and a seat at the table',
      body: ['PJM gives buyers and sellers of all kinds open and fair access to the grid. Competition then delivers the lowest-cost power available to meet demand at any given time.',
        'Members also get a seat at the table in PJM’s stakeholder process, where markets, operations and policy are debated. Non-members may attend meetings too.'],
      focus: ['a', 'b', 'c'], stats: { idea: 'open access + stakeholder voice' },
    },
    {
      short: 'The money', tag: 'NUMBERS', title: 'About $5 billion a year',
      body: ['PJM estimates its operations, markets and planning save about $5 billion each year. Transmission upgrades cut annual congestion costs by $1.4 billion over 10 years. Pooling allows a smaller reserve margin, avoiding $1.25 billion.',
        'Replacing older plants with 68,000 MW of newer ones since 2011 avoids $1.1 billion; regional dispatch saves $990 million; demand response $265–355 million.'],
      callout: { k: 'know', t: 'These are PJM’s own estimates, comparing a unified PJM against its zones operating separately.' },
      stats: { save: '~$5 billion' },
    },
    {
      short: 'Bigger picture', tag: 'CONCEPT', title: 'Grids of North America',
      body: ['Many local grids are interconnected for reliability and trade. The North American Electric Reliability Corporation (NERC) exists to keep that continental grid reliable, adequate and secure.',
        'Regional organizations that span many states, like PJM, are called independent system operators (ISOs) and regional transmission organizations (RTOs).'],
      callout: { k: 'key', t: 'PJM is both: an RTO that runs the grid and wholesale markets for its members, independent of any one of them.' },
      focus: ['a', 'b', 'c'], flows: ['ab', 'ba', 'bc', 'ca'],
    },
  ],
};
