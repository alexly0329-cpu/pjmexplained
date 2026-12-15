import { table } from './cards.js';
import { building, control, src } from './kit.js';

// From learn.pjm.com/pjm-structure/governance/how-pjm-interacts-with-ferc.
export default {
  id: 'ferc', title: 'PJM and FERC', icon: 'landmark', time: 5, level: 'Intermediate',
  tagline: 'The federal regulator behind every PJM rule: what it does, what it doesn’t, and how PJM talks to it.',
  src: [src('How PJM Interacts with FERC', 'pjm-structure/governance/how-pjm-interacts-with-ferc.aspx'), src('FERC', 'https://www.ferc.gov')],
  stats: [{ id: 'who', label: 'Who', icon: 'landmark' }, { id: 'what', label: 'What happens', icon: 'doc' }],
  legend: [['#6f9a3c', 'filings and orders']],
  learn: [
    { t: 'FERC’s jurisdiction over PJM', at: 0 }, { t: 'What FERC does, and does not, regulate', at: 1 },
    { t: 'Every governing document is filed under the Federal Power Act', at: 2 }, { t: 'The ways PJM engages FERC', at: 3 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    building(s, 'ferc', 5.8, 0.8, { t: 'FERC (Washington, D.C.)', icon: 'landmark' }, { w: 2.6, d: 1.6, h: 2.2, color: 'white' });
    control(s, 'pjm', 1.0, 5.0, { label: { t: 'PJM', icon: 'gauge' } });
    building(s, 'state', 6.4, 6.4, { t: 'state commissions', icon: 'map' }, { w: 1.8, d: 1.4, h: 1.2, color: 'teal' });
    s.flow('file', [[2.8, 5.0, 0.8], [5.8, 2.4, 0.8]], 'cash');
    s.flow('order', [[5.8, 2.2, 1.3], [2.6, 5.0, 1.3]], 'cash', { cls: 'rev' });
    s.card('does', 'FERC DOES / DOES NOT', table(['Does', 'Does not'], [['regulate interstate transmission', 'regulate retail sales'], ['regulate wholesale power sales', 'approve building power plants'], ['review some mergers', 'regulate munis, TVA, most co-ops'], ['monitor markets, impose penalties', 'regulate nuclear plants (NRC)'], ['act as an independent agency', 'regulate CO2 or air emissions (EPA)']], { cols: [12, 160], W: 300 }), { w: 310, h: 150, from: 1, until: 1 });
    s.card('docs', 'FILED AND ACCEPTED UNDER THE FPA', table(['Abbr.', 'Document'], [['OATT', 'Open Access Transmission Tariff'], ['OA', 'Operating Agreement'], ['RAA', 'Reliability Assurance Agreement'], ['TOA', 'Transmission Owners Agreement'], ['ISA', 'Interconnection Service Agreement'], ['JOA', 'Joint Operating Agreement']], { cols: [12, 60], W: 290 }), { w: 300, h: 168, from: 2, until: 2 });
  },
  steps: [
    {
      short: 'Jurisdiction', tag: 'CONCEPT', title: 'PJM’s principal regulator',
      body: ['The Federal Energy Regulatory Commission is the principal regulatory agency with jurisdiction over PJM, its markets and its services.',
        'FERC is an independent agency within the U.S. Department of Energy that regulates the interstate transmission of electricity, natural gas and oil, plus hydropower and natural gas projects.'],
      focus: ['ferc', 'pjm'], flows: ['file', 'order'], stats: { who: 'FERC', what: 'federal oversight' },
    },
    {
      short: 'Scope', tag: 'CONCEPT', title: 'What FERC does, and what it doesn’t',
      body: ['FERC regulates transmission and wholesale sales of electricity in interstate commerce, reviews certain mergers, and monitors markets and enforces its rules, including with civil penalties.',
        'It does not regulate retail sales to consumers (states do), approve construction of power plants, regulate municipal systems, TVA or most rural co-ops, nuclear plants (NRC) or emissions (EPA).'],
      callout: { k: 'key', t: 'Split of power: FERC owns wholesale and transmission; state commissions own retail rates and siting.' },
      focus: ['ferc', 'state'], stats: { what: 'wholesale + transmission only' },
    },
    {
      short: 'Filings', tag: 'METHOD', title: 'Every rule goes through FERC',
      body: ['All PJM governing documents (OATT, Operating Agreement, RAA, Transmission Owners Agreement, Interconnection Service Agreements, Joint Operating Agreements) must be filed with and accepted by FERC under the Federal Power Act.',
        'Changes reach FERC either because PJM files them under the FPA, or because FERC starts its own rulemaking and orders all RTOs to comply.'],
      focus: ['pjm', 'ferc'], flows: ['file'], stats: { what: 'filing → acceptance or order' },
    },
    {
      short: 'Engagement', tag: 'METHOD', title: 'How PJM talks to FERC',
      body: ['PJM makes formal filings to amend its governing documents and answers FERC proposed rulemakings and staff inquiries, including from the Office of Enforcement.',
        'It also joins FERC technical conferences and workshops, and meets FERC staff and commissioners to explain initiatives and hear feedback before finalizing changes.'],
      focus: ['pjm', 'ferc'], flows: ['file', 'order'], stats: { what: 'filings, answers, conferences, meetings' },
    },
  ],
};
