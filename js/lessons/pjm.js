import { table, list } from './cards.js';
import { plant, towers, homes, control, building, src, fs } from './kit.js';

// From learn.pjm.com/who-is-pjm, /where-we-operate and the PJM at a Glance fact sheet (Nov. 2026).
export default {
  id: 'pjm', title: 'What PJM Is (and Isn’t)', icon: 'landmark', time: 7, level: 'Beginner',
  tagline: 'A neutral nonprofit that owns no wires and no plants, yet directs both for 67 million people.',
  src: [src('Who is PJM?', 'who-is-pjm.aspx'), src('Where We Operate', 'who-is-pjm/where-we-operate.aspx'), fs('PJM at a Glance', 'pjm-at-a-glance')],
  stats: [{ id: 'job', label: 'Job', icon: 'cog' }, { id: 'area', label: 'Footprint', icon: 'map' }, { id: 'type', label: 'Organization', icon: 'landmark' }],
  legend: [['#e8a33a', 'power'], ['#6f9a3c', 'dispatch instructions']],
  learn: [
    { t: 'The three jobs: operate, run markets, plan', at: 0 }, { t: 'Why PJM owns no equipment', at: 1 },
    { t: 'PJM vs your local utility', at: 2 }, { t: 'Where PJM operates', at: 3 },
    { t: 'RTO vs ISO: 4 characteristics, 8 functions', at: 4 }, { t: 'Neighbors and seams', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 3.8, 3.8);
    plant(s, 'g1', 0.4, 0.5, { t: 'owner A’s plant', icon: 'factory' }, { color: 'orange' });
    plant(s, 'g2', 7.6, 0.6, { t: 'owner B’s plant', icon: 'factory' }, { color: 'violet' });
    towers(s, 'tx', [[3.2, 1.0], [5.0, 1.0], [6.6, 1.0]]);
    s.label('tx:l', 5.0, 1.0, 3.3, { t: 'owner C’s lines', icon: 'tower' }, {});
    homes(s, 'home', 0.6, 7.4, { t: 'utility customers', icon: 'house' });
    building(s, 'util', 7.4, 6.8, { t: 'local utility', icon: 'landmark' }, { h: 1.5, color: 'teal' });
    s.flow('cmd1', [[4.0, 3.8, 0.9], [1.6, 1.9, 0.9]], 'cash', { cls: 'slow' });
    s.flow('cmd2', [[5.4, 3.8, 0.9], [8.2, 1.9, 0.9]], 'cash', { cls: 'slow' });
    s.flow('pw', [[1.9, 1.0, 0.4], [3.2, 1.0, 2.7], [6.6, 1.0, 2.7], [7.6, 1.2, 0.4]], 'hv');
    s.flow('ret', [[7.4, 7.6, 0.1], [2.5, 7.8, 0.1]], 'ac');
    s.card('vs', 'PJM VS YOUR UTILITY', table(['', 'PJM', 'Local utility'], [['Owns lines/plants', 'no', 'often'], ['Sends your bill', 'no', 'yes'], ['Fixes street outages', 'no', 'yes'], ['Sells at retail', 'no', 'yes'], ['Runs wholesale market', 'yes', 'no'], ['Regulated by', 'FERC', 'state PUC']], { cols: [12, 140, 200], W: 290 }), { w: 300, h: 172, from: 2, until: 2 });
    s.card('rto', 'WHAT MAKES AN RTO (FERC)', list([['4 characteristics', 'independence · regional scope · operational authority · short-term reliability'], ['8 functions', 'tariffs · congestion · parallel path flow · ancillary services'], ['', 'OASIS · market monitoring · expansion planning · interregional coordination']], { gap: 34 }), { w: 340, h: 136, from: 4, until: 4 });
  },
  steps: [
    {
      short: 'Three jobs', tag: 'CONCEPT', title: 'Operate, trade, plan',
      body: ['PJM Interconnection does three things: it keeps the lights on by directing the high-voltage grid, it administers competitive wholesale electricity markets, and it plans what the grid will need years ahead.',
        'Operating the grid is a constant balancing act. PJM reacts instantly to changes in demand, equipment problems and weather.'],
      callout: { k: 'key', t: 'PJM calls these its three priorities. Lessons 04, 05 and 06 take each in turn.' },
      focus: ['pjm'], flows: ['cmd1', 'cmd2', 'pw'], stats: { job: 'operate · markets · plan' },
    },
    {
      short: 'Owns nothing', tag: 'CONCEPT', title: 'The air traffic controller',
      body: ['PJM does not own power lines or generators. It is a neutral, regulated organization that directs their operation for many different owners.',
        'It acts as an agent giving competing suppliers and electricity users fair access to the transmission system. Coordinating owners through one operator makes big outages less likely and lowers power costs.'],
      focus: ['pjm', 'g1', 'g2', 'tx'], flows: ['cmd1', 'cmd2'], stats: { type: 'nonprofit, independent, FERC-regulated' },
    },
    {
      short: 'Not your utility', tag: 'CONCEPT', title: 'PJM is not the power company',
      body: ['Your local utility delivers power to your home, sends your bill and repairs the line on your street. Its retail rates are set by the state.',
        'PJM works one level up: it runs the wholesale market where utilities and suppliers buy power in large blocks, “similar to the way the stock market works.”'],
      focus: ['util', 'home', 'pjm'], flows: ['ret'], stats: { job: 'wholesale + grid, not retail' },
    },
    {
      short: 'Footprint', tag: 'NUMBERS', title: '13 states and D.C.',
      body: ['PJM serves all or parts of Delaware, Illinois, Indiana, Kentucky, Maryland, Michigan, New Jersey, North Carolina, Ohio, Pennsylvania, Tennessee, Virginia, West Virginia and the District of Columbia: about 369,000 square miles.',
        'As of November 2026: 67+ million people, 88,417 miles of transmission, 185,989 MW of generating capacity from 1,400+ sources. It is the largest grid operator in the U.S., headquartered near Valley Forge, Pa.'],
      callout: { k: 'know', t: 'Learning Center pages written in earlier years say 61 or 65 million people and 62,556 miles. The footprint grew as utilities joined.' },
      flows: ['pw', 'ret'], stats: { area: '13 states + D.C., 67M+ people' },
    },
    {
      short: 'RTO vs ISO', tag: 'CONCEPT', title: 'Why PJM is an RTO',
      body: ['Independent system operators (ISOs, such as New York ISO) and regional transmission organizations (RTOs, such as PJM) both exist to deliver power efficiently and reliably. RTOs must do more.',
        'FERC lists 12 requirements for an RTO: 4 minimum characteristics and 8 minimum functions. Among them, an RTO must be independent and of sufficient regional scope.'],
      focus: ['pjm'], stats: { type: 'RTO (FERC Order 2000 requirements)' },
    },
    {
      short: 'Neighbors', tag: 'CONCEPT', title: 'Grid operators next door',
      body: ['PJM shares borders and coordinates with the Midcontinent ISO (MISO) to the west and the New York ISO (NYISO) to the north. Power flows across those borders every second.',
        'Where two operators meet is called a seam. Joint operating agreements set how flows and congestion at the seam are shared.'],
      callout: { k: 'know', t: 'ISOs and RTOs together form the ISO/RTO Council (IRC), covered in lesson 03.' },
      focus: ['pjm', 'tx'], flows: ['pw'], stats: { area: 'borders MISO and NYISO' },
    },
  ],
};
