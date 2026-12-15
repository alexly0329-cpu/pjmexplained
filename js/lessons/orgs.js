import { list } from './cards.js';
import { control, building, src, fs } from './kit.js';

// From learn.pjm.com/electricity-basics/industry-groups and the Governance fact sheet.
export default {
  id: 'orgs', title: 'The Alphabet Soup', icon: 'layers', time: 8, level: 'Intermediate',
  tagline: 'PJM’s own subsidiaries, its peers, the standards bodies and the governments around it, in one map.',
  src: [src('Industry Groups', 'electricity-basics/industry-groups.aspx'), fs('Governance', 'governance-fact-sheet')],
  stats: [{ id: 'ring', label: 'Ring', icon: 'layers' }, { id: 'eg', label: 'Examples', icon: 'users' }],
  legend: [['#e9fc82', 'PJM companies'], ['#9fdcd3', 'peers'], ['#cfc0e8', 'standards'], ['#c9ccd1', 'government']],
  learn: [
    { t: 'PJM’s own companies: Settlement, EIS/GATS, Connext', at: 0 }, { t: 'Watchdogs: Monitoring Analytics, OPSI, CAPS', at: 1 },
    { t: 'Peers: IRC, GO15, EIPC, MISO joint market, SGIP', at: 2 }, { t: 'Standards: NERC, NAESB, ReliabilityFirst', at: 3 },
    { t: 'Federal: DOE, FERC, EPA, NRC', at: 4 }, { t: 'States: commissions, advocates, NARUC, NASUCA, NASEO', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'pjm', 4.1, 4.2, { label: { t: 'PJM Interconnection', icon: 'gauge' } });
    const b = (id, x, y, t, c, h = 0.9) => building(s, id, x, y, { t }, { w: 1.2, d: 1.0, h, color: c });
    b('set', 2.0, 3.4, 'PJM Settlement', 'yellow'); b('eis', 2.2, 6.0, 'PJM EIS / GATS', 'yellow'); b('cx', 6.6, 3.0, 'PJM Connext', 'yellow');
    b('imm', 6.8, 5.8, 'Monitoring Analytics', 'orange'); b('opsi', 4.4, 7.6, 'OPSI · CAPS', 'orange');
    b('irc', 0.3, 0.4, 'IRC', 'teal'); b('go15', 2.2, 0.3, 'GO15', 'teal'); b('eipc', 4.1, 0.3, 'EIPC', 'teal'); b('jcm', 6.0, 0.3, 'MISO joint market', 'teal'); b('sgip', 8.2, 0.6, 'SGIP', 'teal');
    b('nerc', 0.3, 2.6, 'NERC', 'violet', 1.3); b('naesb', 0.3, 4.6, 'NAESB', 'violet', 1.3); b('rf', 0.4, 6.6, 'ReliabilityFirst', 'violet', 1.3);
    b('doe', 8.6, 2.6, 'DOE · FERC', 'grey', 1.6); b('epa', 8.6, 4.6, 'EPA · NRC', 'grey', 1.6); b('st', 8.4, 7.4, 'state PUCs · advocates', 'grey', 1.6);
    s.card('gats', 'GATS IN ONE LINE EACH', list([['1 certificate per MWh', 'generation output becomes a tradable commodity'], ['Renewable energy credits', 'used for state RPS compliance'], ['Emissions disclosure', 'helps meet state and federal rules']], { gap: 32 }), { w: 300, h: 130, from: 0, until: 0 });
  },
  steps: [
    {
      short: 'PJM companies', tag: 'CONCEPT', title: 'PJM’s own subsidiaries',
      body: ['PJM Settlement, Inc. is the FERC-regulated affiliate that handles all market settlements, billing, credit management and financial settlement, and gives PJM clear legal standing to collect from defaulters.',
        'PJM Environmental Information Services (EIS) runs GATS, the Generation Attribute Tracking System, which tracks renewable energy certificates and emissions. PJM Connext sells consulting, training and operational services to the global industry.'],
      focus: ['pjm', 'set', 'eis', 'cx'], stats: { ring: 'PJM companies', eg: 'Settlement · EIS/GATS · Connext' },
    },
    {
      short: 'Watchdogs', tag: 'CONCEPT', title: 'Market monitor and the states',
      body: ['Monitoring Analytics, spun off from PJM’s Market Monitoring Unit in 2008, is the Independent Market Monitor under long-term contract. It analyzes market data, reports on rule compliance and writes the annual State of the Market Report.',
        'The Organization of PJM States (OPSI, 2005) gathers the regulatory commissions of the 13 states and D.C. The Consumer Advocates of PJM States (CAPS, 2013) represents consumer concerns.'],
      focus: ['imm', 'opsi', 'pjm'], stats: { ring: 'watchdogs', eg: 'IMM · OPSI · CAPS' },
    },
    {
      short: 'Peers', tag: 'CONCEPT', title: 'Other grid operators',
      body: ['The ISO/RTO Council (IRC) joins 10 North American ISOs and RTOs serving two-thirds of U.S. consumers. GO15, founded in 2004 after major blackouts, gathers the world’s 19 largest grid operators; PJM is a founding member and held the presidency in 2013.',
        'The Eastern Interconnection Planning Collaborative (EIPC) models transmission across the eastern grid. The Joint and Common Market is PJM and MISO’s shared process for seam issues. PJM also helped found the Smart Grid Interoperability Panel (SGIP).'],
      focus: ['irc', 'go15', 'eipc', 'jcm', 'sgip'], stats: { ring: 'peers', eg: 'IRC · GO15 · EIPC · JCM · SGIP' },
    },
    {
      short: 'Standards', tag: 'CONCEPT', title: 'Reliability and business standards',
      body: ['NERC develops and enforces reliability standards and trains industry staff. NAESB sets business standards so wholesale and retail gas and power markets fit together.',
        'ReliabilityFirst, a Delaware nonprofit operating since 2006, enforces reliability in much of PJM. It succeeded the Mid-Atlantic Area Council, ECAR and MAIN.'],
      focus: ['nerc', 'naesb', 'rf'], stats: { ring: 'standards', eg: 'NERC · NAESB · RF' },
    },
    {
      short: 'Federal', tag: 'CONCEPT', title: 'Federal agencies',
      body: ['The Department of Energy sets national energy policy and research. FERC, an independent agency within DOE, regulates interstate transmission and wholesale sales.',
        'The Environmental Protection Agency enforces environmental law that every plant must follow. The Nuclear Regulatory Commission, created by the Energy Reorganization Act of 1974, regulates civilian nuclear material.'],
      focus: ['doe', 'epa'], stats: { ring: 'federal', eg: 'DOE · FERC · EPA · NRC' },
    },
    {
      short: 'States', tag: 'CONCEPT', title: 'State government',
      body: ['State commissions regulate retail rates, terms and rules for their utilities. Consumer advocates, independent of the commissions, represent ratepayers before regulators and courts.',
        'National groups bundle them: NARUC (regulatory commissions), NASUCA (44 consumer advocates in 42 states and D.C.) and NASEO (governor-designated state energy officials, formed 1986).'],
      focus: ['st', 'opsi'], stats: { ring: 'states', eg: 'PUCs · advocates · NARUC · NASUCA · NASEO' },
    },
  ],
};
