import { table, list } from './cards.js';
import { building, control, plant, towers, homes, src, fs } from './kit.js';

// From learn.pjm.com/pjm-structure/member-org, the Doing Business with PJM FAQs and the Membership fact sheet (Jan. 2025).
export default {
  id: 'members', title: 'Members & Sectors', icon: 'users', time: 7, level: 'Beginner',
  tagline: 'Who can join PJM, the five sectors every member must fit, and what joining actually takes.',
  src: [src('Membership Organization', 'pjm-structure/member-org.aspx'), src('Doing Business with PJM FAQs', 'pjm-structure/governance/doing-business-with-pjm-faqs.aspx'), fs('Membership in PJM', 'pjm-membership-fact-sheet')],
  stats: [{ id: 'who', label: 'Who', icon: 'users' }, { id: 'vote', label: 'Votes at MC/MRC?', icon: 'doc' }],
  legend: [['#a9d4ec', 'sector'], ['#6f9a3c', 'participation']],
  learn: [
    { t: 'Members vs stakeholders', at: 0 }, { t: 'The five sectors', at: 1 }, { t: 'Lines of business', at: 2 },
    { t: 'Voting, Affiliate, Associate and Special members', at: 3 }, { t: 'Ex officio participants', at: 4 }, { t: 'How to join: steps, 90 days, credit, FERC authority', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'pjm', 4.0, 4.0, { label: { t: 'PJM stakeholder process', icon: 'users' } });
    towers(s, 'to', [[1.0, 1.0]], { h: 2.4 });
    s.label('to:l', 1.0, 1.0, 2.6, { t: 'Transmission Owner', icon: 'tower' }, {});
    plant(s, 'go', 4.2, 0.3, { t: 'Generation Owner', icon: 'factory' }, { color: 'orange' });
    building(s, 'ed', 7.8, 1.2, { t: 'Electric Distributor', icon: 'zap' }, { h: 1.3, color: 'teal' });
    homes(s, 'euc', 0.4, 7.4, { t: 'End-Use Customer', icon: 'house' });
    building(s, 'os', 7.6, 7.0, { t: 'Other Supplier', icon: 'chart' }, { h: 1.3, color: 'violet' });
    for (const [id, a] of [['f1', [1.4, 1.6]], ['f2', [4.9, 1.6]], ['f3', [8.2, 2.4]], ['f4', [2.2, 7.4]], ['f5', [7.8, 7.0]]]) s.flow(id, [[...a, 0.3], [4.9, 4.7, 0.3]], 'cash', { cls: 'slow' });
    s.card('lob', 'LINES OF BUSINESS (SUB-SECTORS)', list([['Consumer advocates', ''], ['Curtailment service providers', ''], ['Financial traders', ''], ['Generation owners · load serving entities', ''], ['Power marketers · transmission owners', '']], { gap: 22 }), { w: 300, h: 140, from: 2, until: 2 });
    s.card('types', 'TYPES OF MEMBERSHIP', table(['Type', 'Markets?', 'MC/MRC vote?'], [['Voting', 'yes', 'yes'], ['Affiliate', 'yes', 'lower groups only'], ['Associate', 'no', 'none'], ['Special (ECLRP)', 'emergency load', 'none']], { cols: [12, 110, 180], W: 290 }), { w: 300, h: 132, from: 3, until: 3 });
    s.card('join', 'TO JOIN, A MEMBER MUST', list([['Qualify for one of the 5 sectors', 'per the Operating Agreement'], ['Apply, pay fees, establish credit', 'enrollment form starts it'], ['Share PJM’s costs', ''], ['Obey emergency orders', ''], ['Plan, operate in cooperation; join RTEP', '']], { gap: 26 }), { w: 310, h: 164, from: 5, until: 5 });
  },
  steps: [
    {
      short: 'Who’s in', tag: 'CONCEPT', title: 'A membership organization',
      body: ['PJM members include electricity distributors, transmission and generation owners, organizations that sell power to end users, marketing firms and end-use customers. Membership is required to trade in PJM’s markets, but not every member is a market participant.',
        'Stakeholders are a wider group: members plus the Organization of PJM States (OPSI), state consumer advocates, the Independent Market Monitor, PJM staff and the Board. Non-members may attend stakeholder meetings.'],
      focus: ['pjm'], flows: ['f1', 'f2', 'f3', 'f4', 'f5'], stats: { who: 'members + wider stakeholders' },
    },
    {
      short: 'Five sectors', tag: 'CONCEPT', title: 'Every member fits a sector',
      body: ['The Members Committee is divided into five sectors: Transmission Owner, Generation Owner, Electric Distributor, End-Use Customer and Other Supplier. Each represents a different part of the industry.',
        'A prospective member must qualify for at least one sector, as defined in the Operating Agreement and Manual 35.'],
      callout: { k: 'key', t: 'Sectors matter because senior-committee votes are weighted by sector, not by company. Lesson “Sector-Weighted Voting” shows the math.' },
      focus: ['to', 'go', 'ed', 'euc', 'os'], stats: { who: '5 sectors' },
    },
    {
      short: 'Lines of business', tag: 'CONCEPT', title: 'Sub-sectors called lines of business',
      body: ['Within the five sectors, members are further classified into lines of business: consumer advocates, curtailment service providers, financial traders, generation owners, load serving entities, power marketers and transmission owners.',
        'A load serving entity (LSE) is any company that sells electricity to end users in the region, such as a utility or retail supplier.'],
      focus: ['to', 'go', 'ed', 'euc', 'os'], stats: { who: '7 lines of business' },
    },
    {
      short: 'Member types', tag: 'CONCEPT', title: 'Four kinds of membership',
      body: ['Voting Members trade in the markets and vote at the Members Committee (MC) and Markets and Reliability Committee (MRC). Affiliate Members are in the same corporate family as a Voting Member: they can trade, but vote only at senior task forces and lower committees.',
        'Associate Members do not trade and have no votes anywhere. Special Members join only for the Emergency Customer Load Reduction Program, without votes.'],
      focus: ['pjm'], stats: { vote: 'Voting members only' },
    },
    {
      short: 'Ex officio', tag: 'CONCEPT', title: 'Advocates and regulators at the table',
      body: ['Ex officio State Office of Consumer Advocate representatives vote at the MC and MRC as part of the End-Use Customer sector, and in all lower groups.',
        'Ex officio regulatory representatives from federal and state agencies with authority over a member may take part in the stakeholder process but do not vote.'],
      focus: ['euc', 'pjm'], flows: ['f4'], stats: { vote: 'consumer advocates yes; regulators no' },
    },
    {
      short: 'Joining', tag: 'METHOD', title: 'How to become a member',
      body: ['The first step is the Membership Enrollment form; a PJM representative then guides the rest. The process can take up to 90 days.',
        'Market sellers also need market-based rate authority from FERC, granted to sellers that show they have mitigated market power. Power marketers need it to buy and sell at wholesale. Credit requirements are set out in PJM’s Credit Overview.'],
      focus: ['pjm'], flows: ['f1', 'f2', 'f3', 'f4', 'f5'], stats: { who: 'up to 90 days to join' },
    },
  ],
};
