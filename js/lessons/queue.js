import { list } from './cards.js';
import { plant, towers, control, src, fs } from './kit.js';

// From learn.pjm.com Planning for the Future and the "Generation Interconnection" fact sheet (2025).
export default {
  id: 'queue', title: 'Connecting New Generators', icon: 'users', time: 7, level: 'Intermediate',
  tagline: 'From “first come” to “first ready”: how a new plant asks to plug in, what it pays, and why it takes years.',
  src: [src('Planning for the Future', 'three-priorities/planning-for-the-future.aspx'), fs('Generation Interconnection', 'generation-interconnection-fact-sheet')],
  stats: [{ id: 'step', label: 'Step', icon: 'doc' }, { id: 'pays', label: 'Who pays', icon: 'cash' }],
  legend: [['#e8a33a', 'power'], ['#6f9a3c', 'money']],
  learn: [
    { t: 'PJM studies, it does not approve', at: 0 }, { t: 'Why the old serial queue jammed', at: 1 }, { t: 'Cycles: first-ready, first-served', at: 2 },
    { t: 'The four steps', at: 3 }, { t: 'Who pays for upgrades', at: 4 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 3.8, 6.6, { label: { t: 'PJM interconnection studies', icon: 'doc' } });
    for (let i = 0; i < 5; i++) s.box('q', 0.4 + i * 1.0, 0.6, 0, 0.7, 0.7, 0.3 + (i % 3) * 0.15, ['yellow', 'teal', 'yellow', 'orange', 'teal'][i], { k: 40 + i });
    s.label('q:l', 2.6, 1.0, 0.9, { t: 'requests: solar, wind, storage, gas', icon: 'sun' });
    plant(s, 'gen', 6.8, 0.6, { t: 'new plant', icon: 'factory' }, { color: 'orange' });
    towers(s, 'tx', [[7.6, 3.6], [7.6, 5.6]]);
    s.label('tx:l', 8.4, 4.6, 3.2, { t: 'network upgrades', icon: 'tower' }, { from: 4 });
    s.flow('in', [[2.6, 1.4, 0.3], [4.2, 6.6, 0.3]], 'electric', { cls: 'slow' });
    s.flow('g', [[7.6, 2.0, 0.5], [7.6, 3.6, 2.6], [7.6, 5.6, 2.6], [5.6, 7.0, 0.5]], 'hv', { from: 3 });
    s.flow('pay', [[7.0, 2.0, 0.3], [5.4, 6.6, 0.3]], 'cash', { from: 4 });
    s.card('steps', 'THE STEPS', list([['1 · Proposal', 'enter a Cycle by its deadline (set 6 months ahead)'], ['2 · System Impact Study', 'grid effects, upgrade cost and timing'], ['3 · Facilities Study', 'detailed design of upgrades'], ['4 · Interconnection Agreement', 'developer + transmission owner + PJM']], { gap: 32 }), { w: 310, h: 150, from: 3, until: 3 });
  },
  steps: [
    {
      short: 'Role', tag: 'CONCEPT', title: 'PJM studies; it does not approve',
      body: ['PJM administers how new or upgraded generators connect to the grid. All projects are treated equally, regardless of size, location or fuel.',
        'PJM does not approve projects. It studies each one’s impact on the grid and what it costs to connect. The developer pays for the studies.'],
      focus: ['pjm', 'q'], flows: ['in'], stats: { step: 'overview', pays: 'developer pays for studies' },
    },
    {
      short: 'Old queue', tag: 'PROBLEM', title: 'Thousands of small projects',
      body: ['New projects shifted from a few large thermal plants to thousands of requests for smaller, dispersed renewable projects. The old serial queue, “first-come, first-served”, studied them one by one and backed up for years.'],
      focus: ['q'], flows: ['in'], stats: { step: 'serial queue (old)' },
    },
    {
      short: 'Cycles', tag: 'METHOD', title: 'First-ready, first-served',
      body: ['FERC approved PJM’s reforms in 2022. Starting July 2023, PJM moved to a Cycle approach: projects are studied together in clusters, and those that are ready move first.',
        'The transition is clearing about 230,000 MW of mostly renewable projects before the new rules are fully in place in 2026. Since 2023, interconnection studies also feed directly into RTEP.'],
      callout: { k: 'know', t: 'Readiness means site control and money at risk. Each later step requires more financial commitment, so speculative projects drop out early.' },
      focus: ['q', 'pjm'], flows: ['in'], stats: { step: 'cluster Cycle (new)' },
    },
    {
      short: 'Steps', tag: 'METHOD', title: 'From request to agreement',
      body: ['A developer submits a request and joins a Cycle. PJM runs System Impact Studies to estimate needed upgrades, cost and timing, then a Facilities Study designs them in detail.',
        'Finally the developer, the transmission owner and PJM sign a Generation Interconnection Agreement that sets the terms of connection.'],
      focus: ['gen', 'pjm', 'tx'], flows: ['g'], stats: { step: 'proposal → studies → agreement' },
    },
    {
      short: 'Costs', tag: 'TRADE-OFF', title: '“But for” upgrades',
      body: ['A new generator pays for the facilities that connect it, plus any transmission upgrades that would not be needed but for the projects in its Cycle.',
        'Obligations rise at each decision point and developers can withdraw at each one. Expensive upgrades are a big reason many queued projects never get built.'],
      focus: ['gen', 'tx'], flows: ['pay', 'g'], stats: { pays: 'developer pays connection + upgrades' },
    },
  ],
};
