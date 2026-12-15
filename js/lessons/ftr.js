import { code, list } from './cards.js';
import { plant, towers, building, control, src } from './kit.js';

// From learn.pjm.com FTR FAQs, Auction Revenue Rights FAQs and the FTR fact sheet. Dollar example is illustrative.
export default {
  id: 'ftr', title: 'FTRs & ARRs', icon: 'shield', time: 9, level: 'Advanced', track: 'deep',
  tagline: 'Insurance against congestion: how a Financial Transmission Right pays out, and where ARRs come from.',
  src: [src('FTR FAQs', 'three-priorities/buying-and-selling-energy/ftr-faqs.aspx'), src('Auction Revenue Rights FAQs', 'three-priorities/buying-and-selling-energy/auction-revenue-faqs.aspx'), src('FTRs: Protection Against Congestion Charges (PDF)', '-/media/about-pjm/newsroom/fact-sheets/ftr-fact-sheet.ashx')],
  stats: [{ id: 'path', label: 'FTR path', icon: 'tower' }, { id: 'val', label: 'Hourly value', icon: 'cash' }, { id: 'kind', label: 'Instrument', icon: 'doc' }],
  legend: [['#e8a33a', 'energy'], ['#6f9a3c', 'money']],
  learn: [
    { t: 'The congestion cost an LSE faces', at: 0 }, { t: 'An FTR pays the congestion difference', at: 1 }, { t: 'When an FTR becomes a liability', at: 2 },
    { t: 'Four ways to get FTRs', at: 3 }, { t: 'ARRs: allocated, converted or cashed', at: 4 }, { t: 'Revenue adequacy, SFT and collateral', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    plant(s, 'src', 0.4, 0.6, { t: 'source: node A', icon: 'factory' }, { color: 'orange' });
    towers(s, 'tx', [[3.4, 2.4], [5.2, 4.2]]);
    building(s, 'sink', 7.4, 6.4, { t: 'sink: node B (LSE)', icon: 'house' }, { w: 1.6, d: 1.4, h: 1.8, color: 'teal' });
    control(s, 'pjm', 0.6, 6.8, { label: { t: 'PJM FTR auctions', icon: 'chart' } });
    s.flow('f', [[1.9, 1.3, 0.4], [3.4, 2.4, 2.7], [5.2, 4.2, 2.7], [7.6, 6.4, 0.6]], 'hv');
    s.flow('cr', [[2.4, 6.8, 0.4], [7.4, 7.0, 0.4]], 'cash', { from: 1, until: 1 });
    s.flow('ch', [[7.4, 7.2, 0.4], [2.4, 7.0, 0.4]], 'cash', { from: 2, until: 2 });
    s.card('pay', 'FTR A → B, 100 MW (ILLUSTRATIVE)', code(['DA congestion component, one hour:', '  node A = −$2.00   node B = +$13.00', 'value = (B − A) × MW', '      = ($13 − (−$2)) × 100 = +$1,500', '', 'LSE’s congestion cost on 100 MW: −$1,500', 'Net congestion exposure:              $0']), { w: 310, h: 132, from: 1, until: 1 });
    s.card('neg', 'SAME FTR, FLOW REVERSES', code(['node A = +$6.00   node B = −$4.00', 'value = (−$4 − $6) × 100 = −$1,000', '', 'Holder PAYS: the FTR points against', 'the congested direction this hour.']), { w: 310, h: 104, from: 2, until: 2 });
    s.card('get', 'FOUR WAYS TO GET FTRs', list([['Long-term auction', 'next three one-year planning periods'], ['Annual auction', 'all transmission capability of PJM'], ['Monthly auctions', 'leftover FTRs; buy or sell any month'], ['Secondary market', 'bilateral trades between participants']], { gap: 30 }), { w: 300, h: 150, from: 3, until: 3 });
  },
  steps: [
    {
      short: 'The risk', tag: 'PROBLEM', title: 'Congestion lands on the buyer',
      body: ['When congestion forces higher-priced power into an area, the LMP there rises above the LMP where the cheap power is made. Load pays more into the system than generators receive.',
        'That difference, the congestion charge, can be passed to consumers. A load serving entity buying at node B from a source at node A faces it every congested hour.'],
      focus: ['src', 'tx', 'sink'], flows: ['f'], stats: { path: 'A → B', kind: 'exposure' },
    },
    {
      short: 'The payout', tag: 'NUMBERS', title: 'An FTR pays the congestion difference',
      body: ['A Financial Transmission Right is a financial contract between a source and a sink. Each hour it pays the holder the difference in day-ahead congestion prices between the two points, times its megawatts.',
        'If the LSE holds a 100 MW FTR from A to B, the $1,500 of congestion it pays is offset by $1,500 from the FTR.'],
      callout: { k: 'key', t: 'FTRs are purely financial. They create no obligation to deliver power and work independently of actual flows.' },
      focus: ['sink', 'pjm'], flows: ['f', 'cr'], stats: { val: '+$1,500 (credit)', kind: 'hedge' },
    },
    {
      short: 'Liability', tag: 'PROBLEM', title: 'When the FTR costs you',
      body: ['An FTR is a credit when it points the same way as the congested flow (price higher at the sink). It is a liability, a charge, when it points the opposite way.',
        'Financial traders who hold FTRs without load take this risk deliberately.'],
      focus: ['sink', 'pjm'], flows: ['ch'], stats: { val: '−$1,000 (charge)', kind: 'liability' },
    },
    {
      short: 'Auctions', tag: 'METHOD', title: 'Where FTRs come from',
      body: ['PJM members and transmission service customers can bid to buy or offer to sell FTRs in PJM’s long-term auction (next three planning years), the annual auction (all of PJM’s transmission capability) and monthly auctions (leftovers).',
        'They can also trade FTRs bilaterally in a secondary market. Buying an FTR never changes a customer’s responsibility to deliver electricity.'],
      focus: ['pjm'], stats: { kind: 'long-term · annual · monthly · secondary' },
    },
    {
      short: 'ARRs', tag: 'CONCEPT', title: 'Auction Revenue Rights',
      body: ['ARRs are allocated each year to firm and network transmission customers along paths from specific generators to their load. Each entitles the holder to a share of the Annual FTR Auction revenue.',
        'An ARR holder can convert it into an FTR, or keep it and collect the auction revenue for that path. ARRs are re-assigned daily within a zone as customers switch suppliers, and residual ARRs are allocated when new transmission capability appears. They trade only between affiliates, through eFTR.'],
      callout: { k: 'know', t: 'ARRs return congestion money to the customers who pay for the grid: they are the property right; the FTR is the tradable hedge.' },
      focus: ['sink', 'pjm'], flows: ['cr'], stats: { kind: 'ARR → FTR or auction revenue' },
    },
    {
      short: 'Guardrails', tag: 'METHOD', title: 'Can PJM pay all the FTRs?',
      body: ['Revenue adequacy means the congestion charges PJM collects cover the FTR and ARR credits it owes. To protect it, PJM runs a Simultaneous Feasibility Test on every request: the full set awarded must be physically supportable by the grid under normal conditions.',
        'FTR positions not backed by ARR credits need collateral, posted by wire or letter of credit and set aside in eCredit under Tariff Attachment Q.'],
      focus: ['pjm', 'tx'], flows: ['f'], stats: { kind: 'SFT + collateral' },
    },
  ],
};
