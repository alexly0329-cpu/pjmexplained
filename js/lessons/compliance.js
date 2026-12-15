import { list, table } from './cards.js';
import { control, plant, towers, building, src } from './kit.js';

// From learn.pjm.com/pjm-structure/compliance and its General, Generation Owner, LSE, PSE and Transmission Owner FAQs.
export default {
  id: 'compliance', title: 'Reliability Standards & Compliance', icon: 'shield', time: 7, level: 'Advanced', track: 'deep',
  tagline: 'NERC writes the reliability rules, regional entities enforce them, and PJM holds six registered roles.',
  src: [src('Compliance', 'pjm-structure/compliance.aspx'), src('General compliance FAQs', 'pjm-structure/compliance/general.aspx'), src('Generation Owner FAQs', 'pjm-structure/compliance/generation-owners.aspx'), src('LSE FAQs', 'pjm-structure/compliance/load-serving-entities.aspx')],
  stats: [{ id: 'role', label: 'Role', icon: 'shield' }, { id: 'std', label: 'Standard', icon: 'doc' }],
  legend: [['#6f9a3c', 'directives and data']],
  learn: [
    { t: 'Who sets the rules: FERC, NERC, NAESB', at: 0 }, { t: 'Regional entities: ReliabilityFirst and SERC', at: 1 },
    { t: 'PJM’s six NERC roles', at: 2 }, { t: 'Generators: voltage schedules through the TO', at: 3 }, { t: 'LSEs: your bill proves your boundary', at: 4 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    building(s, 'nerc', 0.6, 0.6, { t: 'NERC standards', icon: 'doc' }, { w: 1.6, d: 1.2, h: 1.8, color: 'white' });
    building(s, 're', 3.4, 0.6, { t: 'ReliabilityFirst · SERC', icon: 'shield' }, { w: 1.6, d: 1.2, h: 1.4, color: 'violet' });
    control(s, 'pjm', 3.6, 4.0, { label: { t: 'PJM: BA, RC, TOP, PA, RP, TSP', icon: 'gauge' } });
    towers(s, 'to', [[8.2, 2.4]], { h: 2.4 });
    s.label('to:l', 8.2, 2.4, 2.6, { t: 'Transmission Owner', icon: 'tower' }, {});
    plant(s, 'gen', 7.6, 6.4, { t: 'Generator Operator', icon: 'factory' }, { color: 'orange' });
    building(s, 'lse', 0.8, 7.2, { t: 'Load Serving Entity', icon: 'house' }, { h: 1.1, color: 'teal' });
    s.flow('rules', [[2.2, 1.2, 1.0], [3.4, 1.2, 1.0]], 'cash');
    s.flow('audit', [[4.2, 1.8, 0.8], [4.4, 4.0, 0.8]], 'cash');
    s.flow('v1', [[5.4, 4.2, 0.6], [8.2, 2.6, 0.6]], 'cash');
    s.flow('v2', [[8.2, 2.8, 0.4], [8.3, 6.4, 0.4]], 'cash');
    s.flow('bill', [[3.8, 5.4, 0.4], [1.6, 7.2, 0.4]], 'cash');
    s.card('roles', 'PJM’S NERC-REGISTERED ROLES', table(['Role', 'Means'], [['Balancing Authority', 'matches supply and demand'], ['Reliability Coordinator', 'wide-area reliability view'], ['Transmission Operator', 'operates the grid'], ['Planning Authority', 'plans the system'], ['Resource Planner', 'resource adequacy'], ['Transmission Service Provider', 'sells transmission service']], { cols: [12, 150], W: 300 }), { w: 310, h: 172, from: 2, until: 2 });
  },
  steps: [
    {
      short: 'Rule makers', tag: 'CONCEPT', title: 'Who writes the reliability rules',
      body: ['FERC regulates PJM. Under FERC, the North American Electric Reliability Corporation (NERC) develops and enforces mandatory reliability standards for the bulk power system, monitors it, assesses future adequacy and audits owners, operators and users.',
        'PJM also follows the business standards of the North American Energy Standards Board (NAESB), a forum for seamless wholesale and retail gas and electricity markets.'],
      focus: ['nerc', 'pjm'], flows: ['rules'], stats: { std: 'NERC + NAESB' },
    },
    {
      short: 'Regional entities', tag: 'CONCEPT', title: 'Regional enforcers',
      body: ['Regional entities hold agreements with NERC to monitor and enforce compliance. PJM falls under ReliabilityFirst (formed 2006 from three older councils: MAAC, ECAR and MAIN) and SERC Reliability Corporation, which covers all or parts of 16 central and southeastern states.',
        'The Learning Center map shows eight regional entities. Mergers since then have reduced the count to six.'],
      callout: { k: 'know', t: 'RTOs are audited by ReliabilityFirst, NERC and SERC every three years. Doing it once for the region saves transmission owners about $2 million in individual audits.' },
      focus: ['re', 'nerc'], flows: ['rules', 'audit'], stats: { role: 'audited every 3 years' },
    },
    {
      short: 'PJM’s roles', tag: 'CONCEPT', title: 'One company, six registered functions',
      body: ['In NERC’s registry PJM is the Balancing Authority, Reliability Coordinator, Transmission Operator, Planning Authority, Resource Planner and Transmission Service Provider for its region.',
        'Each role carries its own standards. Reliability coordination actions, for example, are described in Manual 37. PJM reports compliance status to members through the Reliability Standards and Compliance Subcommittee.'],
      focus: ['pjm'], stats: { role: 'BA · RC · TOP · PA · RP · TSP' },
    },
    {
      short: 'Generators', tag: 'METHOD', title: 'Voltage orders flow through the TO',
      body: ['NERC VAR-001 requires the Transmission Operator to give generators a voltage schedule and tolerance band. PJM is that operator; it approves the schedules and communicates them through the local Transmission Owner. Limits are posted in Manual 03.',
        'Generator operators must keep 24-hour voice and data contact with PJM (COM-002). A generator proves it sits inside PJM’s metered boundary with its Interconnection (Service) Agreement.'],
      focus: ['pjm', 'to', 'gen'], flows: ['v1', 'v2'], stats: { role: 'GO follows PJM via TO', std: 'VAR-001/002, COM-002' },
    },
    {
      short: 'LSEs', tag: 'METHOD', title: 'Your PJM bill is your proof',
      body: ['A load serving entity must show its load is inside a Balancing Authority (BAL-005). In PJM the bill is the proof: the Reliability Pricing Model charge is billed only to LSEs inside the PJM Balancing Authority Area, under the RAA.',
        'An LSE cannot tell on its own that it is resource-deficient. Only PJM, as Reliability Coordinator or Balancing Authority, declares an Energy Emergency Action.'],
      focus: ['pjm', 'lse'], flows: ['bill'], stats: { role: 'LSE', std: 'BAL-005, EOP-002' },
    },
  ],
};
