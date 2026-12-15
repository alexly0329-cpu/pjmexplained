import { code } from './cards.js';
import { plant, control, homes, src } from './kit.js';

// From learn.pjm.com "Understanding Uplift and Out-of-Market Payments". Dollar example is illustrative.
export default {
  id: 'uplift', title: 'Uplift: Paying the Babysitter', icon: 'cash', time: 5, level: 'Intermediate',
  tagline: 'Why some generators get paid outside the market price, and why that keeps them following PJM’s instructions.',
  src: [src('Understanding Uplift and Out-of-Market Payments', 'three-priorities/buying-and-selling-energy/understanding-uplift-and-out-of-market-payments.aspx')],
  stats: [{ id: 'case', label: 'Case', icon: 'doc' }, { id: 'pay', label: 'Payment', icon: 'cash' }],
  legend: [['#6f9a3c', 'uplift payment']],
  learn: [
    { t: 'What uplift and out-of-market payments are', at: 0 }, { t: 'The babysitter analogy', at: 1 },
    { t: 'Lost opportunity cost', at: 2 }, { t: 'Make-whole when price misses cost', at: 3 }, { t: 'Benefits and challenges', at: 4 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'pjm', 3.8, 3.8);
    plant(s, 'gen', 0.6, 0.6, { t: 'generator told to back down', icon: 'factory' }, { color: 'orange' });
    plant(s, 'gen2', 7.4, 0.8, { t: 'unit run for reliability', icon: 'flame' }, { color: 'red' });
    homes(s, 'home', 3.6, 7.6, { t: 'costs spread to market participants', icon: 'house' });
    s.flow('down', [[4.0, 3.9, 0.9], [1.6, 1.9, 0.9]], 'cash', { cls: 'slow' });
    s.flow('up1', [[4.0, 4.6, 0.4], [1.8, 1.9, 0.4]], 'cash', { from: 2 });
    s.flow('up2', [[5.6, 4.0, 0.4], [7.8, 2.1, 0.4]], 'cash', { from: 3 });
    s.flow('alloc', [[5.0, 7.6, 0.3], [4.8, 5.2, 0.3]], 'cash', { from: 4 });
    s.card('loc', 'LOST OPPORTUNITY COST (ILLUSTRATIVE)', code(['Scheduled: 200 MW for the hour', 'Told to cut to 150 MW (excess power)', 'LMP $50, unit cost $30 → margin $20/MWh', '', 'Lost margin = 50 MW × $20 = $1,000', 'Uplift paid so following orders is', 'never worse than ignoring them.']), { w: 310, h: 120, from: 2, until: 2 });
  },
  steps: [
    {
      short: 'Uplift', tag: 'CONCEPT', title: 'Payments outside the market price',
      body: ['Uplift is an out-of-market payment to generation or demand response resources so they are fairly paid when they follow PJM instructions to produce or reduce power.',
        'Out-of-market payments are exceptions to normal market rules, made to keep the grid reliable.'],
      focus: ['pjm', 'gen'], flows: ['down'], stats: { case: 'following PJM instructions' },
    },
    {
      short: 'Babysitter', tag: 'CONCEPT', title: 'The babysitter analogy',
      body: ['A babysitter booked noon to 5 p.m. still gets paid for five hours if a parent comes home an hour early. That values the time they held open for you.',
        'And because they are paid fairly, they keep showing up. Uplift works the same way for generators.'],
      focus: ['gen'], stats: { case: 'booked hours, shortened shift' },
    },
    {
      short: 'Lost opportunity', tag: 'METHOD', title: 'Lost opportunity cost',
      body: ['A generator scheduled for a set number of hours may be told to stop or reduce output, for example when there is excess power or its output would cause control problems.',
        'It is paid as if it had run its full schedule. In the example, cutting 50 MW costs the unit $1,000 of margin, which uplift restores.'],
      focus: ['gen', 'pjm'], flows: ['down', 'up1'], stats: { case: 'lost opportunity cost', pay: '$1,000 (example)' },
    },
    {
      short: 'Make-whole', tag: 'METHOD', title: 'Called in, paid in full',
      body: ['Like a babysitter called in for an emergency who is paid a full day and reimbursed for gas or groceries, a unit PJM runs for reliability, even when its offer is above the market price, is made whole for its costs.',
        'The generator is willing to respond to PJM even when it is inconvenient or does not match its offer, because it will be compensated.'],
      focus: ['gen2', 'pjm'], flows: ['up2'], stats: { case: 'run for reliability', pay: 'covers offer cost' },
    },
    {
      short: 'Trade-offs', tag: 'TRADE-OFF', title: 'Worth it, but watched',
      body: ['The key benefit: uplift values generators for their service, which keeps them following dispatch instructions for a reliable grid and fair, efficient markets.',
        'The challenge: the cost is spread across market participants and does not appear in the LMP. PJM is working to make uplift more transparent with stakeholders.'],
      focus: ['home', 'pjm'], flows: ['alloc', 'up1', 'up2'], stats: { pay: 'allocated to participants' },
    },
  ],
};
