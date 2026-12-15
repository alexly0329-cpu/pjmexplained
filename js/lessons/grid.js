import { list, table } from './cards.js';
import { plant, towers, sub, homes, building, control, src, fs } from './kit.js';

// From learn.pjm.com/electricity-basics and the PJM at a Glance fact sheet (Nov. 2026).
export default {
  id: 'grid', title: 'The Grid in One Picture', icon: 'zap', time: 6, level: 'Beginner',
  tagline: 'Power plant to wall socket in four stops, and where PJM sits on the route.',
  src: [src('Electricity Basics', 'electricity-basics.aspx'), fs('PJM at a Glance', 'pjm-at-a-glance')],
  stats: [{ id: 'stage', label: 'Stage', icon: 'layers' }, { id: 'v', label: 'Voltage', icon: 'zap' }, { id: 'who', label: 'Who runs it', icon: 'users' }, { id: 'scale', label: 'PJM scale', icon: 'map' }],
  legend: [['#e8a33a', 'high-voltage power'], ['#7c63d0', 'distribution power'], ['#6f9a3c', 'money']],
  learn: [
    { t: 'The four stops: generation, transmission, distribution, customer', at: 0 }, { t: 'Why transmission is the “interstate highway”', at: 2 },
    { t: 'Why distribution is the “city street”', at: 3 }, { t: 'Wholesale vs retail transactions', at: 4 }, { t: 'What PJM does, and does not own', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    plant(s, 'gen', 0.4, 0.6, { t: 'generator', icon: 'factory' }, { color: 'orange' });
    sub(s, 'up', 2.5, 0.8, { t: 'step-up substation', icon: 'cog' });
    towers(s, 'tx', [[4.3, 1.3], [5.9, 1.3], [7.5, 1.3]]);
    s.label('tx:l', 5.9, 1.3, 3.1, { t: 'transmission ≥ 100 kV', icon: 'tower' }, {});
    sub(s, 'down', 8.4, 2.6, { t: 'step-down substation', icon: 'cog' });
    s.cyl('dist', 6.6, 5.0, 0, 0.18, 1.6, 'rock', { label: { t: 'distribution ~13 kV', icon: 'zap' }, lopt: { dy: -6 } });
    homes(s, 'home', 3.6, 7.4, { t: 'homes', icon: 'house' });
    building(s, 'biz', 7.8, 6.6, { t: 'businesses', icon: 'factory' }, { h: 1.8 });
    control(s, 'pjm', 0.5, 4.2);
    s.flow('f-gen', [[1.9, 1.3, 0.05], [2.5, 1.3, 0.05]], 'hv');
    s.flow('f-hv', [[3.6, 1.3, 0.7], [4.3, 1.3, 2.7], [7.5, 1.3, 2.7], [8.9, 2.6, 0.7]], 'hv');
    s.flow('f-dist', [[8.9, 3.6, 0.05], [6.6, 5.0, 0.05], [6.6, 7.4, 0.05], [5.5, 7.4, 0.05]], 'ac');
    s.flow('f-biz', [[6.6, 5.0, 0.05], [7.8, 6.6, 0.05]], 'ac');
    s.flow('f-cmd', [[2.3, 4.6, 0.6], [2.3, 2.0, 0.6], [2.5, 1.5, 0.6]], 'cash', { cls: 'slow' });
    s.card('ws', 'WHOLESALE VS RETAIL', table(['', 'Wholesale', 'Retail'], [['Seller', 'generator', 'utility / supplier'], ['Buyer', 'reseller (utility)', 'home, business'], ['Volume', 'large blocks', 'kWh on a bill'], ['Regulator', 'FERC', 'state commission'], ['PJM role', 'runs the market', 'none']], { cols: [12, 78, 182], W: 296 }), { w: 304, h: 152, from: 4, until: 4 });
    s.card('glance', 'PJM AT A GLANCE (NOV. 2026)', list([['67+ million people', '13 states + Washington, D.C.'], ['88,417 miles', 'of high-voltage transmission'], ['185,989 MW', 'generating capacity, 1,400+ sources'], ['Founded 1927', 'nonprofit, near Valley Forge, Pa.']], { gap: 31 }), { w: 300, h: 160, from: 5, until: 5 });
  },
  steps: [
    {
      short: 'Four stops', tag: 'CONCEPT', title: 'Plant, highway, street, socket',
      body: ['The grid is the interconnected system that keeps electricity flowing to homes and businesses at every moment. Power makes four stops: a generator makes it, transmission carries it long distances, distribution delivers it locally, and a customer uses it.',
        'PJM Interconnection is a regional transmission grid operator. It works behind the scenes so the first three stops always match the fourth.'],
      callout: { k: 'key', t: 'Electricity is used the instant it is made. Every stop must stay in balance, every second.' },
      flows: ['f-gen', 'f-hv', 'f-dist', 'f-biz'], stats: { stage: 'Whole route' },
    },
    {
      short: 'Generation', tag: 'CONCEPT', title: 'Generators make the power',
      body: ['A generator or power plant turns a primary source into electricity: burning coal or gas, splitting uranium, or capturing wind, sun or falling water.',
        'PJM has a diverse fuel mix: nuclear, natural gas, other fossil fuels, and renewables such as wind and solar. The next lesson goes through each one.'],
      focus: ['gen', 'up'], flows: ['f-gen'], stats: { stage: 'Generation', v: '2.3–24 kV at the plant' },
    },
    {
      short: 'Transmission', tag: 'CONCEPT', title: 'Transmission: the interstate highway',
      body: ['Generation connects to the transmission system: wires that carry large amounts of power at high voltage over long distances. Transmission lines, transformers and substations run at 100 kV (100,000 volts) and above.',
        'That voltage is too high to deliver to a home or business, so it must be stepped down first.'],
      callout: { k: 'know', t: 'PJM oversees the high-voltage system at 100 kV and above. It does not run your neighborhood lines.' },
      focus: ['up', 'tx', 'down'], flows: ['f-hv'], stats: { stage: 'Transmission', v: '100 kV and above', who: 'PJM directs; owners own' },
    },
    {
      short: 'Distribution', tag: 'CONCEPT', title: 'Distribution: the city street',
      body: ['Substations “step down” the voltage onto distribution lines, the lines you see along residential streets. Neighborhood distribution runs at about 13 kV; a street transformer drops it again for the house.',
        'Distribution is the last leg. It runs the appliances that keep food cold, clothes clean and rooms warm or cool.'],
      focus: ['down', 'dist', 'home', 'biz'], flows: ['f-dist', 'f-biz'], stats: { stage: 'Distribution', v: '~13 kV street, 120/240 V home', who: 'Local utility' },
    },
    {
      short: 'Wholesale vs retail', tag: 'CONCEPT', title: 'Two kinds of sale',
      body: ['In a wholesale transaction, a large volume is sold to an intermediary who resells it. Here the product is electricity, the intermediary is, for example, a utility, and the final customer is a home or business.',
        'In a retail transaction, power is sold directly to the end user: homes, commercial buildings, factories. PJM administers the wholesale process across its region and has no part in retail sales.'],
      callout: { k: 'key', t: 'PJM is a wholesale-market and grid operator. Your monthly bill comes from your utility or retail supplier, not from PJM.' },
      focus: ['gen', 'home', 'biz'], stats: { stage: 'Markets' },
    },
    {
      short: 'PJM’s role', tag: 'NUMBERS', title: 'The air traffic controller',
      body: ['PJM coordinates wholesale markets and directs the regional grid that keeps the lights on for more than 67 million people in all or parts of 13 states and Washington, D.C.',
        'Like air traffic controllers, PJM does not own the equipment it directs. Others own the power lines and plants; PJM tells generators how much to produce and watches the lines for overloads.'],
      callout: { k: 'know', t: 'Rule of thumb from PJM: 1 megawatt powers roughly 800 to 1,000 homes.' },
      focus: ['pjm', 'gen', 'tx'], flows: ['f-cmd', 'f-hv'], stats: { who: 'PJM directs; owners own', scale: '67M+ people' },
    },
  ],
};
