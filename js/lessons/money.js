import { list } from './cards.js';
import { control, building, coins, src } from './kit.js';

// From learn.pjm.com/who-is-pjm/how-does-pjm-make-money.
export default {
  id: 'money', title: 'How PJM Pays Its Bills', icon: 'cash', time: 5, level: 'Beginner',
  tagline: 'PJM does not make money. It recovers its costs through fixed tariff rates and refunds any surplus every quarter.',
  src: [src('How Does PJM Make Money?', 'who-is-pjm/how-does-pjm-make-money.aspx')],
  stats: [{ id: 'rule', label: 'Rule', icon: 'doc' }, { id: 'flow', label: 'Money flow', icon: 'cash' }],
  legend: [['#6f9a3c', 'fees and refunds']],
  learn: [
    { t: 'Profit neutral by federal regulation', at: 0 }, { t: 'Non-stock, no public debt', at: 1 },
    { t: 'Fixed rates in the tariff, billed by activity', at: 2 }, { t: 'Quarterly refunds and the reserve', at: 3 },
    { t: 'What PJM spends money on', at: 4 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'pjm', 3.9, 3.6, { label: { t: 'PJM', icon: 'landmark' } });
    building(s, 'm1', 0.4, 0.4, { t: 'generator member', icon: 'factory' }, { h: 1.3, color: 'orange' });
    building(s, 'm2', 7.8, 0.6, { t: 'utility member', icon: 'house' }, { h: 1.3, color: 'teal' });
    building(s, 'm3', 0.6, 7.6, { t: 'trader member', icon: 'chart' }, { h: 1.3, color: 'violet' });
    coins(s, 'res', 7.4, 7.4, { label: { t: '~$14M reserve', icon: 'lock' } });
    s.flow('fee1', [[1.6, 1.8, 0.5], [4.2, 3.6, 0.5]], 'cash');
    s.flow('fee2', [[8.4, 2.0, 0.5], [5.4, 3.6, 0.5]], 'cash');
    s.flow('fee3', [[1.8, 7.6, 0.5], [4.2, 5.0, 0.5]], 'cash');
    s.flow('ref', [[4.2, 3.6, 0.5], [1.6, 1.8, 0.5]], 'cash', { cls: 'rev' });
    s.flow('ref2', [[5.4, 3.6, 0.5], [8.4, 2.0, 0.5]], 'cash', { cls: 'rev' });
    s.flow('draw', [[7.4, 7.4, 0.4], [5.6, 5.0, 0.4]], 'cash');
    s.card('cost', 'WHERE THE MONEY GOES', list([['Compensation', 'salaries, overtime, incentives, benefits'], ['Outside services', 'contractors and consultants'], ['Depreciation & interest', 'paying off capital spending over time'], ['Technology', 'software licenses, hardware maintenance'], ['Other', 'facilities, telecom, insurance, training, travel']], { gap: 27 }), { w: 300, h: 170, from: 4, until: 4 });
  },
  steps: [
    {
      short: 'Profit neutral', tag: 'CONCEPT', title: 'PJM does not make money',
      body: ['The simple answer: PJM does not make money. Under federal regulation it operates profit neutral, meaning total revenues and expenses must equal each other over the long term.',
        'Both PJM Interconnection and its billing subsidiary, PJM Settlement, Inc., are regulated by FERC.'],
      focus: ['pjm'], stats: { rule: 'revenue = expenses' },
    },
    {
      short: 'No shares', tag: 'CONCEPT', title: 'No stock, no public debt',
      body: ['Both companies are non-stock companies: neither can issue shares to raise equity.',
        'Neither has debt, such as bonds, issued to the public or traded publicly. There are no shareholders to pay, so there is no profit motive in how PJM runs the grid.'],
      callout: { k: 'key', t: 'Neutrality is built into the finances: PJM gains nothing when prices rise or when one member wins over another.' },
      focus: ['pjm'], stats: { rule: 'non-stock, no public debt' },
    },
    {
      short: 'Fees', tag: 'METHOD', title: 'Fixed rates, billed by activity',
      body: ['PJM recovers its administrative costs, the cost of operating the transmission system and the wholesale markets, mainly through fixed, long-term rates in its Open Access Transmission Tariff (OATT).',
        'Members are billed those rates according to how much they use PJM’s services, so a large, active member pays more than a small one.'],
      focus: ['m1', 'm2', 'm3', 'pjm'], flows: ['fee1', 'fee2', 'fee3'], stats: { flow: 'members → PJM (tariff rates)' },
    },
    {
      short: 'True-up', tag: 'METHOD', title: 'Refund the surplus, draw on the reserve',
      body: ['If fees collected in a calendar quarter exceed actual expenses, PJM refunds the over-collection to members the next quarter.',
        'If fees fall short, PJM may draw on a long-term reserve of about $14 million previously funded by members.'],
      focus: ['pjm', 'res', 'm1', 'm2'], flows: ['ref', 'ref2', 'draw'], stats: { flow: 'surplus refunded quarterly' },
    },
    {
      short: 'Costs', tag: 'NUMBERS', title: 'What PJM spends on',
      body: ['PJM’s expense budget breaks into compensation, outside services, depreciation and interest, technology, and other costs such as facilities, telecom and travel.',
        'PJM reports the lowest administrative cost of any U.S. RTO or ISO, measured as a bundled rate per MWh of transmission served.'],
      focus: ['pjm'], stats: { flow: 'costs recovered from rates' },
    },
  ],
};
