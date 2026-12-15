import { code, table } from './cards.js';
import { plant, building, control, src, fs } from './kit.js';

// From learn.pjm.com Energy Markets, Markets FAQs and the "Understanding the Differences Among PJM’s Markets" fact sheet.
// Two-settlement example numbers are illustrative.
export default {
  id: 'energy', title: 'Day-Ahead & Real-Time', icon: 'clock', time: 8, level: 'Intermediate',
  tagline: 'Lock in a price tomorrow, settle the differences today: PJM’s two-settlement energy market.',
  src: [src('Energy Markets', 'three-priorities/buying-and-selling-energy/energy-markets.aspx'), src('Markets FAQs', 'three-priorities/buying-and-selling-energy/markets-faqs.aspx'), fs('Understanding the Differences Among PJM’s Markets', 'understanding-the-difference-among-pjms-markets')],
  stats: [{ id: 'mkt', label: 'Market', icon: 'clock' }, { id: 'price', label: 'Price', icon: 'cash' }, { id: 'set', label: 'Settlement', icon: 'doc' }],
  legend: [['#e8a33a', 'energy'], ['#6f9a3c', 'money']],
  learn: [
    { t: 'Day-Ahead: a forward market with hourly prices', at: 0 }, { t: 'Who bids, who offers, clearing', at: 1 },
    { t: 'Real-Time: 5-minute spot prices', at: 2 }, { t: 'Two settlements: DA position, RT deviations', at: 3 },
    { t: 'Virtual bids and financial positions', at: 4 }, { t: 'Settled hourly, invoiced weekly', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'pjm', 3.8, 3.8, { label: { t: 'PJM clears both markets', icon: 'chart' } });
    plant(s, 'gen', 0.4, 0.6, { t: 'generator offers', icon: 'factory' }, { color: 'orange' });
    building(s, 'lse', 7.6, 0.8, { t: 'LSE bids', icon: 'house' }, { h: 1.4, color: 'teal' });
    building(s, 'fin', 7.4, 7.0, { t: 'financial participant', icon: 'chart' }, { h: 1.2, color: 'violet' });
    s.flow('o', [[1.9, 1.3, 0.4], [4.0, 3.9, 0.4]], 'cash'); s.flow('b', [[7.8, 2.0, 0.4], [5.6, 3.9, 0.4]], 'cash');
    s.flow('v', [[7.6, 7.0, 0.4], [5.4, 5.2, 0.4]], 'cash', { from: 4 });
    s.flow('p', [[1.9, 1.1, 0.2], [8.0, 1.6, 0.2]], 'hv', { from: 2 });
    s.card('dart', 'DAY-AHEAD VS REAL-TIME', table(['', 'Day-Ahead', 'Real-Time'], [['Type', 'forward', 'spot'], ['Prices', 'hourly, next day', 'every 5 minutes'], ['Based on', 'offers, bids, trades', 'actual grid conditions'], ['Results', '1:30 p.m. ET', 'continuous'], ['Pricing points', 'thousands of nodes', '10,000+ (2026 sheet)']], { cols: [12, 92, 194], W: 300 }), { w: 310, h: 150, from: 2, until: 2 });
    s.card('gen2', 'GENERATOR: TWO SETTLEMENTS (ILLUSTRATIVE)', code(['Day-Ahead: clears 100 MW at $40', '  credit 100 × $40             = $4,000', 'Real time: produces 110 MW, RT LMP $55', '  extra 10 MW × $55            =   $550', '                               ------', 'Total for the hour             = $4,550', '', 'If it made only 90 MW at RT $55:', '  4,000 − 10 × $55            = $3,450']), { w: 310, h: 150, from: 3, until: 3 });
  },
  steps: [
    {
      short: 'Day-Ahead', tag: 'CONCEPT', title: 'A forward market for tomorrow',
      body: ['The Day-Ahead Market is a forward market: prices are set today for energy delivered tomorrow. PJM calculates a locational marginal price (LMP) for each hour of the next operating day.',
        'It lets parties lock in prices for the energy they expect to produce or consume. Results post at 1:30 p.m. Eastern.'],
      focus: ['pjm'], stats: { mkt: 'Day-Ahead', price: 'hourly LMPs' },
    },
    {
      short: 'Bids & offers', tag: 'METHOD', title: 'Bids meet offers',
      body: ['Load serving entities bid the energy they want to buy; generators offer how much they will supply and at what price. Scheduled trades between members and financial transactions are included.',
        'PJM accepts offers from lowest to highest price until it meets bid-in demand plus some reserves. That is clearing. Every cleared bid and offer becomes a financial position.'],
      focus: ['gen', 'lse', 'pjm'], flows: ['o', 'b'], stats: { mkt: 'Day-Ahead', set: 'cleared quantities = DA position' },
    },
    {
      short: 'Real-Time', tag: 'CONCEPT', title: 'The spot market, every five minutes',
      body: ['Reality always differs from the forecast at least a little. The Real-Time Market is a spot market for immediate delivery, with LMPs every five minutes based on actual conditions.',
        'If a supplier finds it is short of what its customers need, it buys the difference in real time. Generators may update offers up to 65 minutes before each hour.'],
      focus: ['gen', 'lse', 'pjm'], flows: ['p', 'o', 'b'], stats: { mkt: 'Real-Time', price: '5-minute LMPs' },
    },
    {
      short: 'Two settlements', tag: 'NUMBERS', title: 'Paid DA for the plan, RT for the difference',
      body: ['Suppliers are paid the day-ahead price for their scheduled output and the real-time price for any output above it. Deviations from the day-ahead schedule settle at real-time prices.',
        'In the example, a plant that clears 100 MW at $40 and then makes 110 MW when real time is $55 earns $4,550. Had it made only 90 MW, it would buy back 10 MW at $55.'],
      callout: { k: 'key', t: 'The day-ahead result is a financial position; real time only settles the difference. Load works the same way in reverse.' },
      focus: ['gen', 'pjm'], flows: ['p', 'o'], stats: { set: 'DA × DA price + (RT − DA) × RT price' },
    },
    {
      short: 'Financial', tag: 'CONCEPT', title: 'Positions without power plants',
      body: ['Because day-ahead awards are financial, participants without generators or load can also take positions, betting that day-ahead and real-time prices will differ. PJM counts these “market-related financial transactions” in day-ahead clearing.',
        'They tend to pull day-ahead prices toward expected real-time prices. They are monitored by PJM and the Independent Market Monitor.'],
      focus: ['fin', 'pjm'], flows: ['v'], stats: { mkt: 'DA virtual positions' },
    },
    {
      short: 'Billing', tag: 'METHOD', title: 'Settled hourly, invoiced weekly',
      body: ['Transactions between buyers and sellers are settled hourly. PJM issues invoices to market participants weekly.',
        'PJM also ran a Day-Ahead Scheduling Reserve market alongside, so reserves available within 30 minutes were lined up for the next day.'],
      callout: { k: 'know', t: 'Lesson “Settlement & Credit” covers who stands behind the payments.' },
      focus: ['pjm'], flows: ['o', 'b'], stats: { set: 'hourly settlement, weekly invoices' },
    },
  ],
};
