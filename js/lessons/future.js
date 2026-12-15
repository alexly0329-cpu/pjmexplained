import { list } from './cards.js';
import { building, towers, plant, control, src, fs } from './kit.js';

// From learn.pjm.com Energy Innovations, Pilot Projects, Alternative & Renewable Generation,
// the Advanced Technology Initiative brochure (2026) and the GATS fact sheet.
export default {
  id: 'future', title: 'Pilots & Grid Innovation', icon: 'sparkle', time: 7, level: 'Intermediate',
  tagline: 'How PJM tests new technology without funding it: flexible data centers, topology optimization, advanced conductors and renewable tracking.',
  src: [src('Pilot Projects', 'energy-innovations/pilot-projects.aspx'), src('Alternative & Renewable Generation', 'energy-innovations/alternative-renewable-gen.aspx'), src('PJM’s Advanced Technology Initiative (PDF)', 'https://learn.pjm.com/-/media/about-pjm/exploring-tomorrows-grid/advanced-tech.ashx'), fs('Generation Attribute Tracking System', 'gats-fact-sheet')],
  stats: [{ id: 'tech', label: 'Technology', icon: 'sparkle' }, { id: 'role', label: 'PJM’s role', icon: 'users' }],
  legend: [['#e8a33a', 'power'], ['#7c63d0', 'data / control']],
  learn: [
    { t: 'How the pilot program works', at: 0 }, { t: 'Flexible data centers', at: 1 }, { t: 'Topology optimization', at: 2 },
    { t: 'Advanced conductors', at: 3 }, { t: 'Renewables and GATS certificates', at: 4 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 3.8, 3.8, { label: { t: 'PJM Advanced Technology Pilot Program', icon: 'sparkle' } });
    building(s, 'dc', 0.4, 0.4, { t: 'AI data center flexes compute', icon: 'layers' }, { w: 2.0, d: 1.6, h: 1.6, color: 'violet' });
    towers(s, 'tx', [[6.4, 1.0], [8.6, 1.0]]);
    s.label('tx:l', 7.5, 1.0, 3.4, { t: 'advanced conductor', icon: 'tower' }, { from: 3, until: 3 });
    s.box('brk', 7.0, 3.4, 0, 1.4, 1.0, 0.7, 'steel', { label: { t: 'breakers switched to reroute flow', icon: 'cog' } });
    plant(s, 'ren', 0.6, 6.8, { t: 'wind and solar', icon: 'wind' }, { color: 'green' });
    s.box('gats', 6.8, 7.0, 0, 1.6, 1.2, 0.9, 'white', { label: { t: 'GATS: 1 certificate per MWh', icon: 'doc' } });
    s.flow('f1', [[2.4, 1.4, 0.6], [4.0, 3.9, 0.6]], 'light'); s.flow('f2', [[5.6, 3.9, 0.6], [7.2, 3.6, 0.6]], 'light');
    s.flow('p', [[5.0, 1.0, 0.4], [6.4, 1.0, 2.6], [8.6, 1.0, 2.6]], 'hv');
    s.flow('r', [[2.1, 7.4, 0.4], [6.8, 7.4, 0.4]], 'light');
    s.card('pilot', 'WHAT PJM BRINGS TO A PILOT', list([['People and expertise', 'engineers, operators, analysts'], ['Data and analysis', 'market and grid data'], ['A test site', 'its corporate campus, sometimes'], ['Not money', 'PJM is revenue-neutral; it funds no pilots']], { gap: 32 }), { w: 300, h: 150, from: 0, until: 0 });
  },
  steps: [
    {
      short: 'Pilots', tag: 'CONCEPT', title: 'A testing ground, not a funder',
      body: ['PJM, its members, universities and industry experts work together on new ways to make, store, deliver and use power. Because PJM is independent and revenue-neutral, it does not fund pilot projects directly.',
        'It contributes people, data, analysis and sometimes its campus. Pilots have covered storage, flexible load, transmission operations, DER and microgrids.'],
      focus: ['pjm'], flows: ['f1', 'f2'], stats: { role: 'support, not funding' },
    },
    {
      short: 'Data centers', tag: 'CONCEPT', title: 'Data centers that can flex',
      body: ['Data centers can help meet the demand they create by cutting load at critical peak hours, using backup generation in emergencies, or on-site cleaner generation.',
        'Through EPRI’s DCFlex collaborative, PJM is working with Emerald AI on compute flexibility: slowing or shifting AI computing jobs to lower power use, including at an NVIDIA AI factory in Manassas, Virginia.'],
      focus: ['dc', 'pjm'], flows: ['f1'], stats: { tech: 'compute flexibility', role: 'partner in demonstration' },
    },
    {
      short: 'Topology', tag: 'METHOD', title: 'Rerouting power by switching',
      body: ['Topology control means opening or closing circuit breakers to reroute flow around congestion or reliability problems. Operators and transmission owners traditionally found these switching solutions by hand.',
        'PJM’s topology optimization software now runs every 15 minutes, assessing configurations and recommending switches where reliability holds.'],
      focus: ['brk', 'pjm'], flows: ['f2', 'p'], stats: { tech: 'topology optimization', role: 'runs every 15 min' },
    },
    {
      short: 'Conductors', tag: 'CONCEPT', title: 'More power through the same towers',
      body: ['Advanced conductors carry more power than conventional steel-reinforced aluminum wire, for new lines or reconductoring old ones. Some PJM transmission owners have installed high-temperature, low-sag ACSS lines.',
        'They can need special handling and maintenance, so owners judge them case by case.'],
      focus: ['tx'], flows: ['p'], stats: { tech: 'advanced conductors (e.g. ACSS)', role: 'TOs decide' },
    },
    {
      short: 'GATS', tag: 'CONCEPT', title: 'Tracking every green megawatt-hour',
      body: ['Most PJM power still comes from coal, gas, nuclear and oil, but renewables keep growing. The Generation Attribute Tracking System (GATS), owned by a PJM subsidiary, creates a uniquely numbered certificate for every MWh, recording its source, location, fuel and emissions.',
        'Certificates are traded until retired, letting suppliers prove compliance with state renewable portfolio standards in states including NJ, MD, PA, DC, DE, IL, OH and VA. Homeowners with solar can earn and sell them too.'],
      focus: ['ren', 'gats'], flows: ['r'], stats: { tech: 'renewable energy credits', role: 'GATS registry' },
    },
  ],
};
