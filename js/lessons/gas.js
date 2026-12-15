import { table } from './cards.js';
import { plant, homes, control, src } from './kit.js';

// From learn.pjm.com Gas/Electric Industry Coordination, "The Natural Gas Supply Chain" and "How is PJM Addressing Gas-Electric Concerns?".
export default {
  id: 'gas', title: 'Gas & Electric Coordination', icon: 'flame', time: 8, level: 'Intermediate',
  tagline: 'Gas is PJM’s biggest fuel, so the gas pipeline system has become part of the power grid’s reliability.',
  src: [src('Gas/Electric Industry Coordination', 'three-priorities/keeping-the-lights-on/gas-electric-industry.aspx'), src('The Natural Gas Supply Chain', 'three-priorities/keeping-the-lights-on/gas-electric-industry/the-natural-gas-supply-chain.aspx'), src('How is PJM Addressing Gas-Electric Concerns?', 'three-priorities/keeping-the-lights-on/gas-electric-industry/how-is-pjm-addressing-gas-electric-concerns.aspx')],
  stats: [{ id: 'link', label: 'Supply-chain link', icon: 'flame' }, { id: 'risk', label: 'Risk to generators', icon: 'zap' }],
  legend: [['#2a9d8f', 'natural gas'], ['#e8a33a', 'electricity']],
  learn: [
    { t: 'Why gas overtook coal', at: 0 }, { t: 'Marcellus, Utica and storage', at: 1 }, { t: 'Producers and interstate pipelines', at: 2 },
    { t: 'Local distribution companies and marketers', at: 3 }, { t: 'Polar Vortex and the gas-electric team', at: 4 }, { t: 'Two different operating days', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    s.cyl('well', 0.8, 0.8, 0, 0.3, 1.2, 'grey', { label: { t: 'producer (wellhead)', icon: 'mountain' } });
    s.cyl('stor', 0.8, 4.2, 0, 0.6, 0.7, 'teal', { label: { t: 'underground storage', icon: 'layers' } });
    s.box('pipe', 1.6, 2.2, 0, 6.4, 0.3, 0.3, 'steel', { label: { t: 'interstate pipeline (FERC)', icon: 'flame' } });
    plant(s, 'gen', 7.8, 0.4, { t: 'gas generator', icon: 'factory' }, { color: 'orange' });
    s.box('ldc', 5.4, 5.0, 0, 1.4, 1.2, 0.8, 'teal', { label: { t: 'local distribution co.', icon: 'flame' } });
    homes(s, 'home', 1.8, 7.4, { t: 'heating customers', icon: 'house' });
    s.cyl('oil', 8.8, 2.4, 0, 0.35, 0.8, 'dark', { label: { t: 'backup oil', icon: 'droplet' }, from: 3 });
    control(s, 'pjm', 7.0, 7.2);
    s.flow('g1', [[0.8, 1.1, 0.3], [1.6, 2.35, 0.3]], 'gas');
    s.flow('g2', [[1.6, 2.35, 0.3], [8.0, 2.35, 0.3], [8.4, 1.7, 0.3]], 'gas');
    s.flow('g3', [[0.8, 4.2, 0.3], [1.8, 2.5, 0.3]], 'gas');
    s.flow('g4', [[6.0, 2.5, 0.3], [6.0, 5.0, 0.3]], 'gas');
    s.flow('g5', [[5.4, 5.6, 0.3], [3.4, 7.4, 0.3]], 'gas');
    s.flow('e1', [[8.8, 1.7, 0.3], [8.4, 7.2, 0.3]], 'hv');
    s.card('days', 'TWO OPERATING DAYS (EASTERN TIME)', table(['', 'Gas', 'Electric'], [['Day runs', '10 a.m. → 10 a.m.', 'midnight → midnight'], ['Key deadline', 'timely nomination 2 p.m.', 'DA results 1:30 p.m.'], ['Since', 'April 2016 change', 'April 2016 change']], { cols: [12, 92, 200], W: 300 }), { w: 310, h: 112, from: 5, until: 5 });
  },
  steps: [
    {
      short: 'The shift', tag: 'CONCEPT', title: 'From coal to gas',
      body: ['Coal dominated PJM for decades. Changing economics, stricter environmental rules for coal, and abundant, cheap gas made gas the favored fuel for new plants.',
        'In 2015 natural gas passed coal as PJM’s leading fuel. Gas is by far the largest generation type, with nearly 80 GW of installed capacity (2020 figure). Nationally, power generation is the biggest user of gas.'],
      focus: ['gen'], flows: ['e1'], stats: { link: 'generation' },
    },
    {
      short: 'Shale & storage', tag: 'NUMBERS', title: 'Gas under PJM’s feet',
      body: ['The Marcellus and Utica shale formations run from northern and western Pennsylvania through eastern Ohio into West Virginia. With hydraulic fracturing, U.S. shale gas output grew more than 1,300% from 2007 to 2020 (EIA).',
        'Just under half of all U.S. underground gas storage sits in PJM’s footprint. Depleted reservoirs, the most common type, inject April–October and withdraw November–March; salt caverns can be drawn anytime.'],
      focus: ['well', 'stor'], flows: ['g1', 'g3'], stats: { link: 'production + storage' },
    },
    {
      short: 'Pipelines', tag: 'CONCEPT', title: 'Producers and interstate pipelines',
      body: ['Producers find and extract gas, then refine it to pipeline quality. In very cold weather, wellhead freeze-offs can cut supply.',
        'Interstate pipelines, regulated by FERC, work much like electric transmission. Big generators often connect directly. Many buy interruptible transportation, which pipelines can limit at peak; firm contracts are far less likely to be cut.'],
      focus: ['well', 'pipe', 'gen'], flows: ['g1', 'g2'], stats: { link: 'producers, pipelines', risk: 'freeze-offs, interruptible service' },
    },
    {
      short: 'LDCs', tag: 'CONCEPT', title: 'Human needs come first',
      body: ['Local distribution companies (LDCs) are state-regulated gas utilities, the gas version of load serving entities. Their first duty is uninterrupted service to firm “human needs” customers such as homes, hospitals and nursing homes on the coldest days.',
        'Generators on LDC systems usually do not qualify, so many keep backup oil on site. Gas marketers often stitch the chain together, buying the commodity, transportation or both for generators.'],
      focus: ['ldc', 'home', 'oil'], flows: ['g4', 'g5'], stats: { link: 'LDCs, marketers', risk: 'curtailed behind heating load' },
    },
    {
      short: 'Coordination', tag: 'METHOD', title: 'After the Polar Vortex',
      body: ['In the 2013–2014 Polar Vortex some gas-fired generators could not run. In 2014 PJM signed a memorandum of understanding and confidentiality agreements with nine major pipelines to share operational data, and formed its Gas/Electric Coordination team.',
        'The team runs daily gas risk assessments from pipeline bulletin boards, weekly winter reviews with pipeline control centers, and outage coordination the rest of the year. An annual fuels survey maps each plant’s contracts, dual-fuel ability and pipelines.'],
      focus: ['pjm', 'pipe', 'gen'], flows: ['g2', 'e1'], stats: { link: 'PJM ↔ pipelines' },
    },
    {
      short: 'Timing', tag: 'TRADE-OFF', title: 'Two clocks that don’t match',
      body: ['In April 2016 PJM moved Day-Ahead results from 4 p.m. to 1:30 p.m. Eastern, while the gas industry moved its timely nomination deadline from 12:30 to 2 p.m. and added a third intraday cycle. Generators now know their schedule before they must book gas.',
        'The days still differ: the electric day runs midnight to midnight; the gas day runs 10 a.m. to 10 a.m. Eastern.'],
      callout: { k: 'warn', t: 'A generator scheduled for a cold evening may need gas bought on the previous gas day, before demand is clear.' },
      focus: ['pjm', 'gen'], stats: { risk: 'schedule mismatch' },
    },
  ],
};
