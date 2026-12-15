import { P } from '../iso.js';
import { table } from './cards.js';
import { src } from './kit.js';

// Illustrative offer stack (MW, $/MWh). PJM's own calculators also label their numbers "representative, not actual".
const OFFERS = [
  ['o1', 'wind + solar', 20, 0, 'green'], ['o2', 'nuclear', 32, 8, 'violet'], ['o3', 'coal', 20, 30, 'black'],
  ['o4', 'gas combined cycle', 45, 38, 'orange'], ['o5', 'gas peakers', 20, 110, 'red'],
];
const GW = 0.06, X0 = 0.3;
const mv = (gw) => ({ '--mx': `${(gw * GW * 25.98).toFixed(1)}px`, '--my': `${(gw * GW * 15).toFixed(1)}px` });

export default {
  id: 'market', title: 'The Market for Electricity', icon: 'chart', time: 7, level: 'Beginner',
  tagline: 'Wholesale vs retail, contract vs auction, and how the cheapest offers “clear” first until the last one sets the price.',
  src: [src('Market for Electricity', 'electricity-basics/market-for-electricity.aspx')],
  stats: [{ id: 'load', label: 'Load', icon: 'house' }, { id: 'last', label: 'Last offer needed', icon: 'factory' }, { id: 'price', label: 'Clearing price', icon: 'cash' }],
  legend: [['#a6d38b', 'wind + solar'], ['#cfc0e8', 'nuclear'], ['#35322f', 'coal'], ['#f0c08f', 'gas CC'], ['#e5534b', 'peakers']],
  learn: [
    { t: 'Wholesale market: generators sell to resellers', at: 0 }, { t: 'Bilateral contract vs organized auction', at: 1 },
    { t: 'How offers “clear”, cheapest first', at: 2 }, { t: 'The last offer sets everyone’s price', at: 3 },
    { t: 'Retail market and customer choice', at: 4 }, { t: 'PJM’s spot markets and why they exist', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'concrete');
    let x = X0;
    OFFERS.forEach(([id, name, gw, p, col], i) => {
      const w = gw * GW, h = 0.25 + p * 0.022;
      s.box(id, x, 3.6, 0, w, 3.0, h, col, { label: { t: `${name} · $${p}` }, lopt: { dy: [-14, -40, -14, -40, -66][i] } });
      x += w;
    });
    const pl = [[X0, 3.0, 0], [X0, 7.2, 0], [X0, 7.2, 3.3], [X0, 3.0, 3.3]].map((p) => P(...p).map((n) => n.toFixed(1)).join(',')).join(' ');
    s.raw('demand', `<g style="transform:translate(var(--mx,0px),var(--my,0px));transition:transform 1.1s cubic-bezier(.4,0,.2,1)"><polygon points="${pl}" fill="#e9fc82" fill-opacity=".38" stroke="#2b2722" stroke-width="2.2" stroke-dasharray="6 4"/></g>`, { from: 2, until: 3, k: 60 });
    s.card('ws', 'WHO BUYS FROM WHOM', table(['Market', 'Seller', 'Buyer', 'Regulator'], [['Wholesale', 'generators', 'resellers', 'FERC'], ['Retail', 'utility / supplier', 'homes, firms', 'state PUC']], { cols: [12, 82, 170, 240], W: 296 }), { w: 304, h: 96, from: 0, until: 1 });
    s.card('ret', 'RETAIL CHOICE', table(['Buy from', 'Price set by'], [['Local utility (default)', 'state regulators'], ['Competitive retailer', 'contract with you'], ['Either way, energy came via', 'the wholesale market']], { cols: [12, 170], W: 296 }), { w: 304, h: 118, from: 4, until: 4 });
  },
  steps: [
    {
      short: 'Wholesale', tag: 'CONCEPT', title: 'Generators sell to resellers',
      body: ['Electricity is bought and sold like other products. The wholesale market is trade between generators and resellers: utilities, competitive power providers and electricity marketers.',
        'A generator first gets approval to connect to the grid. Its output is bought by an entity that resells it to end users. In most of the U.S., wholesale transactions are regulated by the Federal Energy Regulatory Commission (FERC).'],
      callout: { k: 'know', t: 'Some utilities own generation and sell straight to their own customers. They still trade through the wholesale market around it.' },
      stats: {},
    },
    {
      short: 'Contract or auction', tag: 'CONCEPT', title: 'Two ways to set a wholesale price',
      body: ['A buyer and seller can fix a price between themselves in a bilateral contract: a mutual agreement made directly between the two parties.',
        'Or the price can be set by an organized wholesale market, an auction in which each generator offers to supply a specific number of megawatt-hours at a price. PJM runs that auction.'],
      focus: ['o1', 'o2', 'o3', 'o4', 'o5'],
    },
    {
      short: 'Clearing', tag: 'METHOD', title: 'Cheapest offers clear first',
      body: ['PJM stacks the offers from cheapest to most expensive. The cheapest resource “clears” first, then the next cheapest, and so on until supply meets demand.',
        'At a light load of about 60,000 MW, the dashed demand line stops inside the nuclear block. Coal and gas are not needed.'],
      focus: ['o1', 'o2'], vars: mv(48), stats: { load: '~60,000 MW (illustrative)', last: 'nuclear', price: '$8/MWh' },
    },
    {
      short: 'Last one sets it', tag: 'METHOD', title: 'The last offer needed sets the price',
      body: ['When supply matches demand, the market has “cleared.” The price of the last resource needed, plus other market operation charges, becomes the wholesale price.',
        'On a hot afternoon load reaches into the gas combined-cycle block, so every cleared megawatt is paid $38, including the wind farm that offered $0.'],
      callout: { k: 'key', t: 'Paying everyone the clearing price rewards low-cost plants and pushes every seller to offer near its real cost.' },
      focus: ['o1', 'o2', 'o3', 'o4'], vars: mv(110), stats: { load: '~110,000 MW (illustrative)', last: 'gas combined cycle', price: '$38/MWh' },
    },
    {
      short: 'Retail', tag: 'CONCEPT', title: 'The retail market: your bill',
      body: ['After resellers buy in the wholesale market, they sell to end users in the retail market, for example a household paying its local utility each month.',
        'Many consumers can choose: stay with the local utility or pick a competitive retailer. A regulated utility resells at retail rates set by state regulators.'],
      stats: {},
    },
    {
      short: 'PJM’s spot markets', tag: 'CONCEPT', title: 'Why organized markets exist',
      body: ['Organized wholesale markets were created to rein in rising electricity prices and to spur innovation through competition. PJM says its markets have produced a less expensive, more reliable and cleaner grid.',
        'As a neutral, independent regional transmission organization, PJM runs daily “spot markets” where generators sell and utilities or providers buy energy for immediate delivery, across 13 states and D.C.'],
      callout: { k: 'know', t: 'Spot means “for delivery now.” Lesson 05 covers PJM’s Day-Ahead and Real-Time markets in detail.' },
      focus: ['o1', 'o2', 'o3', 'o4', 'o5'],
    },
  ],
};
