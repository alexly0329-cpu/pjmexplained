import { list, table } from './cards.js';
import { building, src, fs } from './kit.js';

// From learn.pjm.com/pjm-structure/governance, the board-selection FAQ and the Governance and Governing Documents fact sheets.
export default {
  id: 'governance', title: 'Board & Governing Documents', icon: 'landmark', time: 8, level: 'Intermediate',
  tagline: 'An independent board, a members committee, and the four documents that define every rule PJM runs on.',
  src: [src('Governance', 'pjm-structure/governance.aspx'), src('How are board members selected?', 'pjm-structure/governance/doing-business-with-pjm-faqs/how-are-board-members-selected.aspx'), fs('Governing Documents', 'pjm-governing-documents-fact-sheet')],
  stats: [{ id: 'body', label: 'Body / document', icon: 'doc' }, { id: 'power', label: 'Role', icon: 'landmark' }],
  legend: [['#e9fc82', 'governing body'], ['#9fb0a5', 'document']],
  learn: [
    { t: 'The two-tier model: Board + Members Committee', at: 0 }, { t: 'Who sits on the Board and how they are chosen', at: 1 },
    { t: 'The Liaison Committee', at: 2 }, { t: 'Tariff, Operating Agreement, RAA, CTOA', at: 3 }, { t: 'Manuals: the detailed rulebook', at: 4 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    building(s, 'board', 3.6, 0.6, { t: 'Board of Managers', icon: 'landmark' }, { w: 2.4, d: 1.4, h: 2.2, color: 'yellow' });
    building(s, 'mc', 3.6, 4.0, { t: 'Members Committee', icon: 'users' }, { w: 2.4, d: 1.4, h: 1.2, color: 'teal' });
    building(s, 'lc', 7.6, 2.4, { t: 'Liaison Committee', icon: 'users' }, { w: 1.4, d: 1.2, h: 0.9, color: 'violet' });
    const doc = (id, x, y, t) => s.box(id, x, y, 0, 1.3, 1.0, 0.25, 'white', { label: { t, icon: 'doc' }, lopt: { dy: -14 } });
    doc('oatt', 0.4, 7.6, 'Tariff (OATT)'); doc('oa', 2.6, 7.8, 'Operating Agreement'); doc('raa', 4.8, 8.0, 'RAA'); doc('ctoa', 7.0, 8.2, 'Consolidated TOA');
    s.box('man', 0.6, 4.6, 0, 1.0, 0.8, 0.9, 'grey', { label: { t: 'PJM Manuals', icon: 'layers' } });
    s.flow('elect', [[4.8, 4.0, 1.3], [4.8, 2.0, 1.3]], 'cash');
    s.flow('liaise', [[7.6, 3.0, 0.6], [6.0, 1.6, 0.6]], 'cash', { cls: 'slow' });
    s.flow('liaise2', [[7.6, 3.2, 0.6], [6.0, 4.6, 0.6]], 'cash', { cls: 'slow rev' });
    s.card('quals', 'NINE VOTING BOARD MEMBERS', list([['4: corporate leadership, finance,', 'accounting, engineering or utility law'], ['1: transmission-dependent utilities', ''], ['1: transmission operation or planning', ''], ['1: commercial markets, trading, risk', ''], ['+ PJM president (non-voting)', 'elected for 3-year staggered terms']], { gap: 27 }), { w: 300, h: 168, from: 1, until: 1 });
    s.card('docs', 'THE GOVERNING DOCUMENTS', table(['Document', 'Signed by', 'Covers'], [['OATT', '(filed tariff)', 'transmission service'], ['Operating Agmt.', 'every member', 'how PJM runs, Board, MC'], ['RAA', 'every LSE', 'capacity, emergencies'], ['CTOA', 'transmission owners', 'joint planning, operation']], { cols: [12, 100, 186], W: 300 }), { w: 310, h: 132, from: 3, until: 3 });
  },
  steps: [
    {
      short: 'Two tiers', tag: 'CONCEPT', title: 'Board and Members Committee',
      body: ['Neutrality and independence are the core of PJM’s business. A two-tier structure protects them: the independent PJM Board of Managers, and the Members Committee (MC), where each member has a representative.',
        'The Board ensures PJM runs the grid safely, operates fair, nondiscriminatory markets and that no member or group has undue influence. The MC advises the Board by proposing and voting on changes.'],
      callout: { k: 'key', t: 'Board members, like all PJM employees, may have no affiliation with or financial stake in any market participant.' },
      focus: ['board', 'mc'], flows: ['elect'], stats: { body: 'Board + MC', power: 'Board decides; MC advises and votes' },
    },
    {
      short: 'The Board', tag: 'CONCEPT', title: 'Nine independent managers',
      body: ['The Board has nine voting members plus the PJM president as a non-voting member. The MC elects voting members to three-year staggered terms at the annual meeting, from candidates proposed by a Nominating Committee.',
        'No Board member may have been a director, officer or employee of a member, or its affiliate, within two years before election.'],
      focus: ['board'], flows: ['elect'], stats: { body: 'Board of Managers', power: 'highest governing body' },
    },
    {
      short: 'Liaison', tag: 'CONCEPT', title: 'A direct line to the Board',
      body: ['The Liaison Committee, formed in 2007, gives members direct contact with the Board. It has up to three members from each sector plus the MC chair and vice chair, and meets the Board before or after each regular Board meeting.',
        'Any member may listen in. Stakeholders can also write to the Board; those letters are published on pjm.com.'],
      focus: ['lc', 'board', 'mc'], flows: ['liaise', 'liaise2'], stats: { body: 'Liaison Committee', power: 'members ↔ Board dialogue' },
    },
    {
      short: 'Documents', tag: 'CONCEPT', title: 'Four governing documents',
      body: ['The Open Access Transmission Tariff (OATT) is the overall document: it requires open, nondiscriminatory access to the high-voltage grid. The Operating Agreement, signed by every member, sets how PJM operates as an RTO and defines the Board, MC and the Office of the Interconnection (PJM staff).',
        'The Reliability Assurance Agreement (RAA), signed by every load serving entity, covers adequate capacity, emergency help and future needs. The Consolidated Transmission Owners Agreement hands some planning and operating duties to PJM.'],
      callout: { k: 'know', t: 'PJM is not a regulator; it is a regulated company. Every change to these documents needs FERC acceptance.' },
      focus: ['oatt', 'oa', 'raa', 'ctoa'], stats: { body: 'OATT · OA · RAA · CTOA', power: 'the binding rules' },
    },
    {
      short: 'Manuals', tag: 'CONCEPT', title: 'Manuals: the how-to',
      body: ['PJM Manuals are the administrative, planning, operating and accounting procedures that implement the governing documents. They are posted on pjm.com with the prior version kept for comparison.',
        'Examples used across this site: Manual 34 (stakeholder process), 35 (definitions), 12 (balancing operations), 03 (transmission operations), 14D (generator requirements).'],
      focus: ['man', 'oatt', 'oa', 'raa', 'ctoa'], stats: { body: 'PJM Manuals', power: 'detailed procedures' },
    },
  ],
};
