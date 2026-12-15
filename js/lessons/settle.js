import { list } from './cards.js';
import { control, building, plant, coins, src } from './kit.js';

// From learn.pjm.com Market Settlements/Billing FAQs, Markets FAQs (PJM Settlement, Inc.) and Industry Groups.
export default {
  id: 'settle', title: 'Settlement & Credit', icon: 'doc', time: 6, level: 'Intermediate', track: 'deep',
  tagline: 'Who stands in the middle of every trade, how members are billed, and why credit is checked before anyone trades.',
  src: [src('Market Settlements/Billing FAQs', 'three-priorities/buying-and-selling-energy/market-settlements-faqs.aspx'), src('Markets FAQs: PJM Settlement', 'three-priorities/buying-and-selling-energy/markets-faqs.aspx'), src('Industry Groups', 'electricity-basics/industry-groups.aspx')],
  stats: [{ id: 'who', label: 'Who', icon: 'landmark' }, { id: 'tool', label: 'Tool / document', icon: 'doc' }],
  legend: [['#6f9a3c', 'payments']],
  learn: [
    { t: 'PJM Settlement, Inc. as counterparty', at: 0 }, { t: 'Rates come from the tariff', at: 1 },
    { t: 'Credit policy: Tariff Attachment Q', at: 2 }, { t: 'Bills, MSRS reports and eCredit', at: 3 }, { t: 'Your utility bill vs a PJM bill', at: 4 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'ps', 3.8, 3.8, { label: { t: 'PJM Settlement, Inc.', icon: 'landmark' } });
    plant(s, 'sell', 0.4, 0.6, { t: 'sellers', icon: 'factory' }, { color: 'orange' });
    building(s, 'buy', 7.6, 0.8, { t: 'buyers', icon: 'house' }, { h: 1.4, color: 'teal' });
    coins(s, 'col', 0.8, 7.4, { label: { t: 'posted collateral', icon: 'lock' } });
    building(s, 'def', 7.4, 7.0, { t: 'a member defaults', icon: 'zap' }, { h: 1.2, color: 'red', from: 0, until: 0 });
    s.flow('b2p', [[7.8, 2.2, 0.4], [5.6, 3.9, 0.4]], 'cash'); s.flow('p2s', [[4.0, 3.9, 0.4], [1.9, 1.4, 0.4]], 'cash');
    s.flow('cc', [[1.2, 7.4, 0.3], [4.0, 5.2, 0.3]], 'cash', { from: 2 });
    s.card('docs', 'WHERE THE RULES LIVE', list([['Rates', 'PJM Tariff, filed with FERC'], ['Credit policy', 'Tariff Attachment Q + Credit Overview'], ['Billing rules', 'accounting manuals (OATT, OA items)'], ['Line items', 'Guide to Billing'], ['Reports', 'Market Settlements Reporting System']], { gap: 27 }), { w: 300, h: 168, from: 3, until: 3 });
  },
  steps: [
    {
      short: 'Counterparty', tag: 'CONCEPT', title: 'One party in the middle',
      body: ['PJM Settlement, Inc. is a Pennsylvania nonprofit subsidiary of PJM that handles settlements, billing, credit management and financial settlement for PJM’s markets. It is the counterparty to members’ pool transactions.',
        'That gives it clear legal standing to collect unpaid balances if a member declares bankruptcy. All PJM members are also members of PJM Settlement, which uses PJM staff under a service agreement.'],
      callout: { k: 'key', t: 'Sellers are paid by PJM Settlement, not by a particular buyer. One member’s default does not land on its trading partner alone.' },
      focus: ['ps', 'sell', 'buy', 'def'], flows: ['b2p', 'p2s'], stats: { who: 'PJM Settlement, Inc.' },
    },
    {
      short: 'Rates', tag: 'CONCEPT', title: 'Same rates as PJM',
      body: ['Rates for transactions through PJM Settlement are the same rates PJM Interconnection applies: the rates for PJM’s services set in its Tariff, which is filed with FERC.',
        'PJM Settlement is itself a FERC-regulated public utility affiliate.'],
      focus: ['ps'], stats: { tool: 'PJM Tariff' },
    },
    {
      short: 'Credit', tag: 'METHOD', title: 'Credit before trading',
      body: ['With few exceptions, a company must establish credit with PJM before it participates in any PJM market. A company can be a member without trading, and then needs no credit.',
        'The FERC-approved credit policy is Attachment Q of the Open Access Transmission Tariff, the governing document for all market credit requirements. Collateral can be set aside for specific uses such as FTRs or RPM.'],
      focus: ['col', 'ps'], flows: ['cc'], stats: { tool: 'Tariff Attachment Q' },
    },
    {
      short: 'Bills & tools', tag: 'METHOD', title: 'Bills, reports and eCredit',
      body: ['PJM publishes a billing example and a Guide to Billing that explains each line item, its agreement reference and its supporting report in the Market Settlements Reporting System (MSRS).',
        'Members manage collateral and credit in eCredit; their Company Account Manager grants access. Detailed billing calculations are in PJM’s accounting manuals.'],
      focus: ['ps', 'buy'], flows: ['b2p'], stats: { tool: 'MSRS, eCredit' },
    },
    {
      short: 'Your bill', tag: 'CONCEPT', title: 'Not your electric bill',
      body: ['PJM bills its members, not households. If you see a capacity or transmission charge on your utility bill and have a question, ask your utility.',
        'Behind that line item, though, are the PJM market settlements covered in this section.'],
      focus: ['buy'], stats: { who: 'utility answers retail questions' },
    },
  ],
};
