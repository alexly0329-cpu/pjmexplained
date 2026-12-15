import { table } from './cards.js';
import { building, homes, control, src, fs } from './kit.js';

// From learn.pjm.com Markets FAQs (Demand Response, Price Responsive Demand), the Demand Response fact sheet (June 2026)
// and the Price Responsive Demand fact sheet.
export default {
  id: 'dr', title: 'Demand Response', icon: 'bulb', time: 7, level: 'Intermediate',
  tagline: 'Getting paid to use less at the right moment: load management, economic DR, CSPs and price-responsive demand.',
  src: [src('Markets FAQs: Demand Response', 'three-priorities/buying-and-selling-energy/markets-faqs.aspx'), fs('Demand Response', 'demand-response-fact-sheet'), src('Price Responsive Demand (PDF)', '-/media/about-pjm/newsroom/fact-sheets/price-responsive-demand.ashx')],
  stats: [{ id: 'type', label: 'Type', icon: 'bulb' }, { id: 'mkt', label: 'Market', icon: 'layers' }, { id: 'paid', label: 'Paid?', icon: 'cash' }],
  legend: [['#6f9a3c', 'payments'], ['#7c63d0', 'reduction offers']],
  learn: [
    { t: 'Why retail customers don’t see wholesale prices', at: 0 }, { t: 'Load management in the capacity market', at: 1 },
    { t: 'Economic DR in energy and ancillary markets', at: 2 }, { t: 'Curtailment Service Providers', at: 3 }, { t: 'What doesn’t count', at: 4 }, { t: 'Price Responsive Demand', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'pjm', 3.8, 3.8, { label: { t: 'PJM markets', icon: 'chart' } });
    building(s, 'csp', 0.6, 0.6, { t: 'Curtailment Service Provider', icon: 'users' }, { h: 1.6, color: 'violet' });
    building(s, 'fac', 7.4, 0.6, { t: 'factory slows a line', icon: 'factory' }, { h: 1.4, color: 'orange' });
    building(s, 'off', 7.6, 3.6, { t: 'office raises thermostat', icon: 'thermo' }, { h: 1.6, color: 'teal' });
    homes(s, 'home', 0.6, 7.4, { t: 'smart-meter homes (PRD)', icon: 'house' });
    s.flow('agg1', [[7.4, 1.2, 0.6], [2.2, 1.2, 0.6]], 'electric'); s.flow('agg2', [[7.6, 4.2, 0.6], [2.2, 1.6, 0.6]], 'electric');
    s.flow('offer', [[1.6, 2.2, 0.6], [4.0, 3.8, 0.6]], 'electric');
    s.flow('pay', [[4.0, 3.9, 0.3], [1.4, 2.2, 0.3]], 'cash'); s.flow('pay2', [[2.2, 1.0, 0.3], [7.4, 1.0, 0.3]], 'cash');
    s.flow('price', [[4.0, 5.2, 0.6], [2.4, 7.4, 0.6]], 'cash', { from: 5 });
    s.card('two', 'TWO WAYS TO PARTICIPATE (CAN DO BOTH)', table(['', 'Load management', 'Economic DR'], [['Market', 'capacity (RPM)', 'energy, ancillary'], ['When', 'pre-emergency, emergency', 'when it is economic'], ['Commitment', 'must reduce if called', 'offer, clears like a gen'], ['If you don’t', 'financial penalty', 'not paid']], { cols: [12, 96, 196], W: 300 }), { w: 310, h: 128, from: 1, until: 2 });
  },
  steps: [
    {
      short: 'Why DR', tag: 'CONCEPT', title: 'Customers who can’t see the price',
      body: ['Wholesale prices change every hour, but most retail customers pay rates based on average costs. They never see price spikes, so they have no reason to cut use when power is most expensive.',
        'Demand response lets retail customers respond to wholesale prices or grid emergencies and be paid for reducing demand, through PJM’s energy, capacity and ancillary markets.'],
      callout: { k: 'key', t: 'A megawatt not used at the peak is worth as much to the grid as a megawatt generated. DR also reduces the need for costly peaking plants.' },
      focus: ['pjm', 'fac', 'off'], stats: { type: 'voluntary', paid: 'yes, for reductions' },
    },
    {
      short: 'Load mgmt', tag: 'CONCEPT', title: 'Load management: a capacity commitment',
      body: ['Most DR in PJM is in the capacity market. Load management (pre-emergency and emergency DR) providers commit, up to three years ahead, to cut load when PJM calls.',
        'If they do not reduce when required they pay a significant financial penalty. This gives PJM flexibility during summer heat waves and other tight conditions.'],
      focus: ['fac', 'off', 'pjm'], flows: ['agg1', 'agg2', 'offer'], stats: { type: 'load management', mkt: 'capacity (RPM)', paid: 'capacity payment; penalty if not' },
    },
    {
      short: 'Economic', tag: 'CONCEPT', title: 'Economic DR: compete like a generator',
      body: ['Economic DR offers load reductions into the Day-Ahead or Real-Time energy market. If its offer price is below the marginal price, it clears and is dispatched like a generator.',
        'It can also offer short bursts of flexibility, minutes or seconds, into Synchronized Reserve, Regulation and Secondary Reserve markets.'],
      focus: ['fac', 'off', 'pjm'], flows: ['offer', 'pay'], stats: { type: 'economic DR', mkt: 'energy + ancillary' },
    },
    {
      short: 'CSPs', tag: 'CONCEPT', title: 'Curtailment Service Providers',
      body: ['Customers participate through Curtailment Service Providers (CSPs), PJM members that act as agents. CSPs help find opportunities and equipment, aggregate many customers’ curtailment, register it with PJM, offer it, submit load data to prove reductions and collect payment.',
        'How the CSP and the customer split the payment is a private agreement between them.'],
      focus: ['csp', 'fac', 'off'], flows: ['agg1', 'agg2', 'offer', 'pay', 'pay2'], stats: { type: 'aggregation via CSP' },
    },
    {
      short: 'Rules', tag: 'PROBLEM', title: 'Only real, extra reductions count',
      body: ['Participation is voluntary, but customers must meet requirements to be paid. Reductions that follow normal operating patterns do not count.',
        'If a customer already trims use to lower its retail bill, those reductions are not eligible for energy market payments.'],
      focus: ['fac', 'off'], stats: { paid: 'not for normal behavior' },
    },
    {
      short: 'PRD', tag: 'CONCEPT', title: 'Price Responsive Demand',
      body: ['Price Responsive Demand (PRD) is a predictable change in use in response to wholesale prices: down when prices rise, up when they fall. It needs dynamic retail rates linked to wholesale prices and advanced two-way meters that record hourly use and can respond automatically.',
        'PRD customers are not paid directly; they save on their bills. PJM treats PRD as a predictable reduction in demand, not as a supply resource, which lowers the capacity the provider must buy.'],
      focus: ['home', 'pjm'], flows: ['price'], stats: { type: 'PRD', mkt: 'reduces obligation', paid: 'bill savings only' },
    },
  ],
};
