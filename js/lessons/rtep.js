import { list, bars } from './cards.js';
import { towers, sub, control, building, plant, src, fs } from './kit.js';

// From learn.pjm.com Planning for the Future, RTEP, "How Transmission Projects Are Planned" and "The Benefits of Transmission" fact sheets.
export default {
  id: 'rtep', title: 'Transmission Planning (RTEP)', icon: 'map', time: 9, level: 'Intermediate',
  tagline: 'How PJM spots tomorrow’s grid problems, asks for solutions, picks one and splits the bill.',
  src: [src('Planning for the Future', 'three-priorities/planning-for-the-future.aspx'), src('Regional Transmission Expansion Planning', 'three-priorities/planning-for-the-future/rtep.aspx'), fs('How Transmission Projects Are Planned', 'how-transmission-projects-are-planned-for-the-regional-electric-grid'), fs('The Benefits of Transmission', 'benefits-of-transmission')],
  stats: [{ id: 'stage', label: 'Stage', icon: 'doc' }, { id: 'who', label: 'Who acts', icon: 'users' }],
  legend: [['#e8a33a', 'power'], ['#e5534b', 'problem']],
  learn: [
    { t: 'PJM as air traffic controller', at: 0 }, { t: 'Annual (15-yr) and long-term (20-yr) planning', at: 1 }, { t: 'What planners look for', at: 2 },
    { t: 'Solution types and competitive windows', at: 3 }, { t: 'Six evaluation criteria', at: 4 }, { t: 'TEAC, Board, FERC, states', at: 5 },
    { t: 'Who pays, who builds', at: 6 }, { t: 'Benefits of transmission', at: 7 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 0.6, 6.8, { label: { t: 'PJM planners', icon: 'map' } });
    plant(s, 'gen', 0.4, 0.4, { t: 'generation', icon: 'factory' }, { color: 'orange' });
    towers(s, 'line', [[3.2, 2.0], [5.0, 3.6]]);
    s.label('line:l', 4.1, 2.8, 3.2, { t: 'overloaded line', icon: 'tower' });
    towers(s, 'new', [[3.0, 4.2], [5.0, 5.4]], { from: 3 });
    s.label('new:l', 4.0, 4.8, 3.2, { t: 'new or rebuilt line', icon: 'tower' }, { from: 3 });
    sub(s, 'sub', 6.6, 4.8, { t: 'substation near limit', icon: 'zap' });
    building(s, 'dc', 7.6, 7.2, { t: 'new data center cluster', icon: 'layers' }, { w: 1.8, d: 1.4, h: 1.4, color: 'violet' });
    s.flow('f', [[1.9, 1.2, 0.5], [3.2, 2.0, 2.6], [5.0, 3.6, 2.6], [6.8, 4.8, 0.6]], 'hv');
    s.flow('f2', [[1.9, 1.6, 0.5], [3.0, 4.2, 2.6], [5.0, 5.4, 2.6], [6.8, 5.2, 0.6]], 'hv', { from: 3 });
    s.flow('f3', [[7.2, 5.6, 0.5], [8.0, 7.2, 0.5]], 'hv');
    s.card('look', 'WHAT PLANNERS LOOK FOR', list([['Overloaded lines', 'carrying as much as they safely can'], ['New generators', 'change flows, overload other lines'], ['Substation limits', 'transformers near capacity'], ['Fast load growth', 'data centers, factories'], ['Resilience', 'extreme weather, fuel risk'], ['Policy & retirements', 'state targets, plants closing']], { gap: 24 }), { w: 300, h: 170, from: 2, until: 2 });
    s.card('crit', 'SIX CRITERIA', list([['Performance', 'does it meet the need?'], ['Cost', 'validated cost and cost limits'], ['Scalability', 'can it expand later?'], ['Impact', 'communities, environment, existing rights-of-way'], ['Risks', 'what could raise cost or delay it'], ['Efficiencies', 'solves several needs, no redundant spend']], { gap: 24 }), { w: 300, h: 170, from: 4, until: 4 });
    s.card('ben', 'TRANSMISSION SAVINGS', bars([{ label: 'congestion saved, 10 yrs', value: 1.4, color: '#a6d38b' }, { label: 'per year, last 5 yrs', value: 0.9, color: '#f6d77e' }], { w: 300, labelW: 140, max: 1.6, fmt: (v) => `$${v}B`, note: 'PJM “Benefits of Transmission”, Jan 2026' }), { w: 310, h: 108, from: 7, until: 7 });
  },
  steps: [
    {
      short: 'Role', tag: 'CONCEPT', title: 'The air traffic controller of the grid',
      body: ['PJM plans so power can reach more than 67 million people reliably and affordably. It studies conditions, spots problems early and coordinates solutions with the companies that own the equipment.',
        'PJM’s oversight is the high-voltage transmission system, not local distribution. It plans and coordinates; transmission owners build, own and operate.'],
      focus: ['pjm', 'line'], flows: ['f'], stats: { stage: 'overview', who: 'PJM plans, TOs build' },
    },
    {
      short: 'Two layers', tag: 'METHOD', title: 'Annual and long-term planning',
      body: ['The Regional Transmission Expansion Plan (RTEP) runs every year and looks up to 15 years ahead for reliability and efficiency needs. Long-term studies, at least every five years, look 20 or more years out with scenarios for technology, economy and demand.',
        'Since 2023 RTEP has been linked with the cluster-based interconnection process, and PJM coordinates with neighbors like MISO and NYISO on cross-border projects.'],
      focus: ['pjm'], stats: { stage: 'study', who: 'PJM' },
    },
    {
      short: 'Needs', tag: 'PROBLEM', title: 'Spotting trouble years early',
      body: ['Planners look for lines and substations nearing safe limits, the effect of new generators on flows, fast-growing local demand, and resilience needs such as extreme weather. They also factor in state policies and retiring plants.'],
      focus: ['line', 'sub', 'dc'], flows: ['f', 'f3'], stats: { stage: 'identify need' },
    },
    {
      short: 'Solutions', tag: 'METHOD', title: 'Asking developers for ideas',
      body: ['Solutions include new lines, rebuilding lines to carry more, voltage-support equipment and advanced grid technologies. Since 2022 PJM opens numbered competitive “windows” (such as 2024 Window 1) for qualified developers to propose projects.',
        'Urgent risks can use a faster Immediate-Need process.'],
      focus: ['new', 'sub'], flows: ['f', 'f2'], stats: { stage: 'competitive window', who: 'developers propose' },
    },
    {
      short: 'Criteria', tag: 'METHOD', title: 'Picking the best proposal',
      body: ['PJM scores proposals on six criteria: performance, cost, scalability, impact, risks and efficiencies.'],
      focus: ['new'], flows: ['f2'], stats: { stage: 'evaluate' },
    },
    {
      short: 'Decision', tag: 'METHOD', title: 'Public review, Board approval',
      body: ['Findings go to public Transmission Expansion Advisory Committee (TEAC) meetings, where anyone can listen and comment. PJM then recommends projects to its Board of Managers.',
        'RTEP says what is needed, not exactly where it goes: developers pick routes and states and localities approve siting and permits. States with policy goals can sponsor projects through the State Agreement Approach.'],
      focus: ['pjm'], stats: { stage: 'TEAC → Board', who: 'stakeholders, Board, states' },
    },
    {
      short: 'Costs', tag: 'TRADE-OFF', title: 'Who builds, who pays',
      body: ['Once approved, transmission owners must build the projects. PJM files the cost-sharing plan with FERC, which allocates costs among transmission zones under federally approved rules.',
        'Those costs reach consumers through transmission charges on their bills.'],
      focus: ['new', 'pjm'], flows: ['f2'], stats: { stage: 'build + FERC cost allocation', who: 'TOs, FERC' },
    },
    {
      short: 'Benefits', tag: 'NUMBERS', title: 'Why build transmission',
      body: ['Each new path adds routes for power, so the system stays up if one piece fails. New lines also cut congestion: PJM credits upgrades with $1.4 billion in congestion savings over 10 years, and about $900 million a year from the last five years of upgrades.',
        'Transmission lets new supply and new customers connect more cheaply.'],
      focus: ['new', 'line'], flows: ['f', 'f2', 'f3'], stats: { stage: 'benefits' },
    },
  ],
};
