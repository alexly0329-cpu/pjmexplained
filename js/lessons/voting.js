import { bars, list } from './cards.js';
import { src, fs } from './kit.js';

// From learn.pjm.com committees & groups FAQs (sector-weighted voting, user groups, task forces) and the Stakeholder Process fact sheet.
const SECT = [['to', 'Transmission Owner'], ['go', 'Generation Owner'], ['ed', 'Electric Distributor'], ['euc', 'End-Use Customer'], ['os', 'Other Supplier']];
const A = [0.40, 0.80, 0.90, 0.95, 0.50], B = [0.40, 0.30, 0.90, 0.95, 0.50]; // share of yes votes per sector
const sum = (v) => v.reduce((a, b) => a + b, 0).toFixed(2);
const tally = (v) => bars(SECT.map(([, n], i) => ({ label: n, value: v[i], color: v[i] >= 0.667 ? '#a6d38b' : '#f2a79b' })), { w: 300, labelW: 112, max: 1, fmt: (x) => x.toFixed(2), note: `Sum ${sum(v)} vs threshold 3.335 → ${sum(v) > 3.335 ? 'PASSES' : 'FAILS'}` });

export default {
  id: 'voting', title: 'Committees & Sector Voting', icon: 'users', time: 8, level: 'Intermediate',
  tagline: 'How a rule change travels from a problem statement to a vote, and the two-thirds math that decides it.',
  src: [src('Committees & Groups FAQs', 'pjm-structure/member-org/committees-groups-faqs.aspx'), src('Sector-weighted voting', 'pjm-structure/member-org/committees-groups-faqs/sector-weighted-voting.aspx'), fs('Stakeholder Process', 'stakeholder-process-fact-sheet'), fs('Committees and Groups', 'pjm-committees-and-groups-fact-sheet')],
  stats: [{ id: 'lvl', label: 'Level', icon: 'layers' }, { id: 'res', label: 'Result', icon: 'doc' }],
  legend: [['#a6d38b', 'sector ≥ 2/3 yes'], ['#f2a79b', 'sector < 2/3 yes']],
  learn: [
    { t: 'The committee ladder: MC, MRC, 4 standing committees', at: 0 }, { t: 'Subcommittees, task forces, user groups, workshops', at: 1 },
    { t: 'CBIR: problem statement to issue charge to consensus', at: 2 }, { t: 'Sector-weighted voting math', at: 3 }, { t: 'A vote that fails', at: 4 }, { t: 'Fast lanes: Quick Fix, CBIR Lite, ELC, CIFP', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    s.box('mc', 3.4, 0.4, 0, 3.0, 1.4, 2.4, 'yellow', { label: { t: 'Members Committee (MC)', icon: 'users' } });
    s.box('mrc', 3.4, 2.6, 0, 3.0, 1.4, 1.8, 'orange', { label: { t: 'Markets & Reliability (MRC)', icon: 'users' } });
    [['mic', 'MIC: markets'], ['oc', 'OC: operations'], ['pc', 'PC: planning'], ['rmc', 'RMC: credit & risk']].forEach(([id, t], i) => s.box(id, 0.5 + i * 2.3, 5.0, 0, 1.6, 1.2, 1.0, 'teal', { label: { t, icon: 'cog' } }));
    [['sub', 'subcommittees'], ['tf', 'task forces'], ['ug', 'user groups'], ['ws', 'workshops']].forEach(([id, t], i) => s.box(id, 0.6 + i * 2.3, 7.6, 0, 1.4, 1.0, 0.45, 'violet', { label: { t } }));
    s.flow('up1', [[4.9, 7.6, 0.5], [4.9, 6.2, 0.9]], 'cash');
    s.flow('up2', [[4.9, 5.0, 1.0], [4.9, 4.0, 1.6]], 'cash');
    s.flow('up3', [[4.9, 2.6, 1.8], [4.9, 1.8, 2.2]], 'cash');
    s.card('ta', 'VOTE A: SHARE OF “YES” BY SECTOR', tally(A), { w: 310, h: 172, from: 3, until: 3 });
    s.card('tb', 'VOTE B: SAME, BUT GENERATORS SAY NO', tally(B), { w: 310, h: 172, from: 4, until: 4 });
    s.card('cbir', 'CONSENSUS BASED ISSUE RESOLUTION', list([['Problem statement', 'anyone flags an issue or opportunity'], ['Issue charge', 'scope, work plan, deliverables, decision rules'], ['Education + interests', 'level the playing field'], ['Solution options', 'stakeholders propose packages'], ['Consensus, then vote', 'report back up the ladder']], { gap: 27 }), { w: 310, h: 168, from: 2, until: 2 });
  },
  steps: [
    {
      short: 'The ladder', tag: 'CONCEPT', title: 'Senior and standing committees',
      body: ['The Members Committee (MC) is the final stop for major changes to governing documents. The Markets and Reliability Committee (MRC) reports to it, decides which issues get studied and reviews changes to the rules and manuals.',
        'Four standing committees report to the MRC: Market Implementation (markets, ARR/FTR), Operating (season-to-season operations, gas-electric, emergencies), Planning (RTEP, reserve requirements, queue, load forecasts) and Risk Management (credit). Meetings are open to the public.'],
      focus: ['mc', 'mrc', 'mic', 'oc', 'pc', 'rmc'], flows: ['up2', 'up3'], stats: { lvl: 'MC → MRC → 4 standing' },
    },
    {
      short: 'Working groups', tag: 'CONCEPT', title: 'Where the detailed work happens',
      body: ['Subcommittees are chartered to study an ongoing topic, such as the interconnection process. Task forces handle one specific, temporary issue and disband when done.',
        'User groups can be formed by five or more voting members with a common interest, but only after an issue has failed in the standard process; they can send proposals straight to the MC and Board. Workshops are non-voting sessions PJM calls on emerging topics.'],
      callout: { k: 'know', t: 'Advisory groups also exist: the Finance Committee reviews budgets, the Audit Advisory Committee covers settlement audits, and the MMUAC advises on the market monitoring plan.' },
      focus: ['sub', 'tf', 'ug', 'ws'], flows: ['up1'], stats: { lvl: 'subcommittees · task forces · user groups' },
    },
    {
      short: 'CBIR', tag: 'METHOD', title: 'Consensus Based Issue Resolution',
      body: ['When PJM, a member, the market monitor or another stakeholder sees an issue, it writes a problem statement. An issue charge then defines scope, work activities, deliverables and how decisions will be made.',
        'The assigned group studies the issue, spends time on education, collects interests and solution options, then builds consensus and reports back. PJM acts as mediator, helping competitors reach agreement.'],
      focus: ['tf', 'sub', 'mic', 'mrc'], flows: ['up1', 'up2', 'up3'], stats: { lvl: 'problem statement → issue charge' },
    },
    {
      short: 'The math', tag: 'METHOD', title: 'Sector-weighted voting',
      body: ['At the MC and MRC each of the five sectors gets 1.00 vote. Within a sector, yes votes are divided by yes plus no votes (abstentions don’t count). The five fractions are added.',
        'The total must beat a two-thirds supermajority: 0.667 × 5 = 3.335. In Vote A the sectors add to 3.55, so the motion passes even though two sectors were split.'],
      callout: { k: 'key', t: 'One company in a small sector can count for more than one in a crowded sector. Weighting by sector keeps any one industry segment from dominating.' },
      focus: ['mc', 'mrc'], stats: { lvl: 'MC / MRC', res: '3.55 > 3.335: passes' },
    },
    {
      short: 'A fail', tag: 'PROBLEM', title: 'One sector can sink a motion',
      body: ['Change one number: generation owners vote 30% yes instead of 80%. The total drops to 3.05, below 3.335, and the motion fails.',
        'Only Voting Members (and ex officio consumer advocates) vote at the MC and MRC. Affiliates vote at senior task forces and lower committees. Subcommittees and task forces take no formal votes at all.'],
      focus: ['mc', 'mrc'], stats: { res: '3.05 < 3.335: fails' },
    },
    {
      short: 'Fast lanes', tag: 'TRADE-OFF', title: 'When the full process is too slow',
      body: ['Quick Fix: an urgent or simple issue arrives with its solution and can be voted at first read. CBIR Lite: an expedited, focused version for narrow issues.',
        'For contentious issues the normal process cannot settle, the Enhanced Liaison Committee lets members and the Board talk directly, with no MC vote. The Critical Issue Fast Path adds alternative proposals and indicative MC voting, for major issues with deadlines only.'],
      callout: { k: 'know', t: 'PJM expects the ELC to be used infrequently and the CIFP very infrequently: only for broad market impact or significant reliability issues.' },
      focus: ['mc', 'mrc'], stats: { lvl: 'Quick Fix · CBIR Lite · ELC · CIFP' },
    },
  ],
};
