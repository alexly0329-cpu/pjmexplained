import { list, table } from './cards.js';
import { control, building, src } from './kit.js';

// From learn.pjm.com "Safeguarding the Grid" and the PJM Tools FAQs.
export default {
  id: 'security', title: 'Safeguarding the Grid', icon: 'shield', time: 6, level: 'Beginner',
  tagline: 'Cyber and physical security, the five-part framework PJM follows, and the tools members log into.',
  src: [src('Safeguarding the Grid', 'three-priorities/keeping-the-lights-on/safeguarding-the-grid.aspx'), src('PJM Tools FAQs', 'three-priorities/keeping-the-lights-on/pjm-tools-faqs.aspx')],
  stats: [{ id: 'fn', label: 'Function', icon: 'shield' }, { id: 'who', label: 'Who', icon: 'users' }],
  legend: [['#6f9a3c', 'information sharing']],
  learn: [
    { t: '24/7 cybersecurity monitoring', at: 0 }, { t: 'The NIST framework’s five functions', at: 1 }, { t: 'NERC CIP standards and the SOC audit', at: 2 },
    { t: 'Partners and reporting suspicious activity', at: 3 }, { t: 'PJM Tools and account security', at: 4 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'pjm', 3.8, 3.8, { label: { t: 'PJM security operations', icon: 'shield' } });
    const b = (id, x, y, t, c) => building(s, id, x, y, { t }, { w: 1.2, d: 1.0, h: 1.1, color: c });
    b('doe', 0.4, 0.4, 'DOE · DHS', 'grey'); b('fbi', 2.6, 0.3, 'FBI · DoD', 'grey'); b('ferc', 4.8, 0.3, 'FERC', 'grey');
    b('isac', 7.2, 0.6, 'E-ISAC · ESCC', 'violet'); b('irc', 8.2, 3.6, 'ISO/RTO Council', 'teal');
    b('mem', 0.6, 7.4, 'members', 'orange'); b('aud', 7.6, 7.4, 'independent auditor', 'yellow');
    s.flow('i1', [[1.0, 1.4, 0.8], [4.0, 3.8, 0.8]], 'cash'); s.flow('i2', [[7.8, 1.6, 0.8], [5.6, 3.9, 0.8]], 'cash');
    s.flow('i3', [[8.2, 4.2, 0.8], [5.6, 4.4, 0.8]], 'cash', { cls: 'rev' }); s.flow('i4', [[1.6, 7.4, 0.8], [4.0, 5.2, 0.8]], 'cash');
    s.card('nist', 'NIST CYBERSECURITY FRAMEWORK', list([['Identify', 'threats; strategy to manage risk'], ['Protect', 'fortify systems'], ['Detect', '24/7 monitoring'], ['Respond', 'well-defined plans'], ['Recover', 'multiple contingency plans']], { gap: 27 }), { w: 290, h: 168, from: 1, until: 1 });
    s.card('tools', 'PJM TOOLS (SINGLE LOGIN)', table(['Tool', 'Used for'], [['eData', 'live ops & market data (free guest)'], ['Data Miner', 'market and ops data downloads'], ['Power Meter', 'meter data submission'], ['InSchedule / ExSchedule', 'internal / interchange schedules'], ['eCredit · eDART', 'collateral · outage tickets']], { cols: [12, 132], W: 300 }), { w: 310, h: 146, from: 4, until: 4 });
  },
  steps: [
    {
      short: '24/7', tag: 'CONCEPT', title: 'Security is reliability',
      body: ['Cyber and physical security are essential to delivering reliable power. PJM, its members, the industry and governments all treat security as a priority.',
        'PJM’s cybersecurity team monitors system performance 24 hours a day, seven days a week, ready to limit any disruption that could threaten the grid.'],
      focus: ['pjm'], stats: { fn: 'monitor 24/7', who: 'PJM security team' },
    },
    {
      short: 'Framework', tag: 'METHOD', title: 'Identify, protect, detect, respond, recover',
      body: ['PJM follows the Cybersecurity Framework from the National Institute of Standards and Technology (NIST), a set of standards and best practices for managing cyber risk.',
        'Its objectives: identify threats and set a risk strategy; protect and fortify systems; detect events through constant monitoring; respond quickly with defined plans; recover using multiple contingency plans.'],
      focus: ['pjm'], stats: { fn: 'NIST CSF: 5 functions' },
    },
    {
      short: 'Standards & audit', tag: 'CONCEPT', title: 'NERC CIP and the SOC report',
      body: ['PJM complies with NERC Critical Infrastructure Protection (CIP) standards, part of the mandatory reliability standards for the bulk power system, written around performance, risk and capability.',
        'An independent auditing firm also tests PJM’s controls over market settlements and their IT systems. This Service Organization Controls (SOC) report assures participants that the millions of dollars flowing daily are handled accurately.'],
      focus: ['pjm', 'aud'], stats: { fn: 'CIP compliance, SOC audit', who: 'NERC, independent auditor' },
    },
    {
      short: 'Partners', tag: 'CONCEPT', title: 'Nobody defends alone',
      body: ['PJM coordinates with the Electricity Subsector Coordinating Council, the Electricity Information Sharing and Analysis Center (E-ISAC), the Departments of Homeland Security, Energy and Defense, FERC, the FBI and the ISO/RTO Council.',
        'PJM, members and industry peers warn each other about suspicious activity such as phishing emails. Anyone who sees something suspicious related to PJM can report it to PJM.'],
      focus: ['doe', 'fbi', 'ferc', 'isac', 'irc', 'mem'], flows: ['i1', 'i2', 'i3', 'i4'], stats: { fn: 'share information', who: 'government + industry' },
    },
    {
      short: 'PJM Tools', tag: 'CONCEPT', title: 'The apps members log into',
      body: ['PJM Tools are web applications that give members real-time data and let them transact, all behind one “suite of tools” login. Only eData offers free guest access; the rest are for members and market participants.',
        'Each company’s Company Account Manager (CAM) grants users access tool by tool. Three failed logins in a row lock an account; the CAM unlocks it.'],
      focus: ['mem', 'pjm'], flows: ['i4'], stats: { fn: 'access control', who: 'Company Account Managers' },
    },
  ],
};
