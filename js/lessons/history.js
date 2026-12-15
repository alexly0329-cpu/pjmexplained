import { src } from './kit.js';

// From PJM's History Highway timeline (learn.pjm.com/history-highway.html) and the Learning Center history pages.
// Milestone posts stand along a diagonal road; each step reveals one era.
const ERA = [
  [[1927, 'first power pool'], [1956, 'name “PJM” adopted']],
  [[1970, 'moves to Valley Forge'], [1997, 'independent ISO']],
  [[1998, 'LMP market'], [2000, 'Day-Ahead + regulation']],
  [[2006, 'first 15-year RTEP'], [2007, 'first capacity auction'], [2009, 'Perfect Dispatch']],
  [[2011, 'new control centers'], [2012, 'Hurricane Sandy'], [2017, '90 years, 1,000 members']],
  [[2020, 'pandemic, 3rd control room'], [2025, 'winter peak record'], [2027, 'centennial']],
];

export default {
  id: 'history', title: 'A Century on the Highway', icon: 'clock', time: 6, level: 'Beginner',
  tagline: 'From three utilities sharing plants in 1927 to the largest grid operator in North America.',
  src: [src('History Highway', 'history-highway.html'), src('Benefits of PJM Membership', 'electricity-basics/benefits-of-pjm-membership.aspx')],
  stats: [{ id: 'era', label: 'Era', icon: 'clock' }, { id: 'shift', label: 'Big shift', icon: 'sparkle' }],
  legend: [['#a9d4ec', 'milestone'], ['#c9ccd1', 'road ahead']],
  learn: [
    { t: 'Why three utilities pooled in 1927', at: 0 }, { t: 'From utility club to independent operator', at: 1 },
    { t: 'The first bid-based markets', at: 2 }, { t: 'Long-range planning and capacity auctions', at: 3 },
    { t: 'Storms, growth and new control centers', at: 4 }, { t: 'Pandemic, record peaks, 100 years', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    s.poly('road', [[0, 4.2, 0.01], [10, 4.2, 0.01], [10, 5.8, 0.01], [0, 5.8, 0.01]], 'dark', { k: 1 });
    s.raw('lane', `<path d="M${s.P(0, 5, 0.02).join(',')}L${s.P(10, 5, 0.02).join(',')}" stroke="#fde3a7" stroke-width="2" stroke-dasharray="10 8"/>`, { k: 2 });
    let i = 0;
    ERA.forEach((era, e) => era.forEach(([yr, t]) => {
      const x = 0.4 + i * 0.62, y = i % 2 ? 6.2 : 3.4;
      s.cyl('p' + yr, x, y, 0, 0.12, 1.0 + (i % 2) * 0.2, 'yellow', { from: e, k: x + y + 5 });
      s.label('p' + yr + ':l', x, y, 1.1 + (i % 2) * 0.2, `${yr} · ${t}`, { from: e, until: e, dy: i % 2 ? 4 : -22 });
      i++;
    }));
  },
  steps: [
    {
      short: '1927–1956', tag: 'CONCEPT', title: 'Three utilities share their plants',
      body: ['In 1927 three utilities in Pennsylvania and New Jersey saw the savings in sharing generation. They tied their systems together with high-voltage lines and formed the world’s first continuing power pool.',
        'More utilities joined, including Maryland ones. On Sept. 26, 1956 the pool took the name Pennsylvania-New Jersey-Maryland Interconnection: PJM.'],
      focus: ['p1927', 'p1956'], stats: { era: '1927–1956', shift: 'pooling begins' },
    },
    {
      short: '1970–1997', tag: 'CONCEPT', title: 'From utility club to independent operator',
      body: ['PJM moved to its Valley Forge, Pa. headquarters in 1970 and launched a website in 1996.',
        'In 1997 PJM became an independent organization: an independent system operator. Non-utility members could now join, and PJM opened its first market, which was cost-based.'],
      callout: { k: 'key', t: '1997 is the pivot: PJM stopped being run by its utilities and became a neutral operator.' },
      focus: ['p1970', 'p1997'], stats: { era: '1970–1997', shift: 'independence' },
    },
    {
      short: '1998–2000', tag: 'CONCEPT', title: 'Prices set by bids, by location',
      body: ['In 1998 PJM opened its bid-based energy market with locational marginal pricing (LMP): a separate price at each point on the grid.',
        'In 2000 it added a Day-Ahead market and a regulation market for second-by-second balancing.'],
      focus: ['p1998', 'p2000'], stats: { era: '1998–2000', shift: 'competitive markets' },
    },
    {
      short: '2006–2009', tag: 'CONCEPT', title: 'Planning far ahead',
      body: ['In 2006 PJM produced its first 15-year Regional Transmission Expansion Plan and set an all-time peak load record of 165,492 MW, still listed as the peak in PJM’s 2019 statistics.',
        'In 2007 it held the first Reliability Pricing Model capacity auction and passed 500 members. 2009 brought “perfect dispatch,” an after-the-fact benchmark of the cheapest possible dispatch, and early tests of plug-in cars following grid signals.'],
      focus: ['p2006', 'p2007', 'p2009'], stats: { era: '2006–2009', shift: 'planning + capacity market' },
    },
    {
      short: '2011–2017', tag: 'CONCEPT', title: 'Storms and growth',
      body: ['In 2011 PJM opened new primary and backup control centers. In 2012 operators kept the grid running through Hurricane Sandy.',
        'Winter peaks set records in 2015 (143,129 MW). In 2017 PJM turned 90, passed 1,000 members and managed the solar output drop during a total solar eclipse.'],
      focus: ['p2011', 'p2012', 'p2017'], stats: { era: '2011–2017', shift: 'resilience' },
    },
    {
      short: '2018–2027', tag: 'CONCEPT', title: 'A grid heading for 100',
      body: ['In 2020 PJM ran through the COVID-19 pandemic with operators split across a third control room. On Jan. 22, 2025 the region set an all-time winter peak record during a cold snap.',
        'Data center growth now drives the fastest load growth in decades. PJM reaches its centennial in 2027.'],
      callout: { k: 'know', t: 'PJM has historically peaked on hot summer days, but the gap between summer and winter peaks is narrowing.' },
      focus: ['p2020', 'p2025', 'p2027'], stats: { era: '2018–2027', shift: 'winter risk, data centers' },
    },
  ],
};
