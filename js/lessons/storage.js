import { bars, list } from './cards.js';
import { control, homes, src } from './kit.js';

// From learn.pjm.com Energy Storage and PJM’s Advanced Technology Initiative brochure (2026).
export default {
  id: 'storage', title: 'Energy Storage', icon: 'battery', time: 6, level: 'Beginner',
  tagline: 'Batteries, pumped hydro, flywheels and water heaters: how stored energy steadies a grid with more wind and solar.',
  src: [src('Energy Storage', 'energy-innovations/energy-storage.aspx'), src('PJM’s Advanced Technology Initiative (PDF)', 'https://learn.pjm.com/-/media/about-pjm/exploring-tomorrows-grid/advanced-tech.ashx')],
  stats: [{ id: 'kind', label: 'Storage type', icon: 'battery' }, { id: 'mw', label: 'In PJM markets', icon: 'gauge' }],
  legend: [['#e8a33a', 'charging / discharging']],
  learn: [{ t: 'Why a variable grid needs storage', at: 0 }, { t: 'The forms storage takes', at: 1 }, { t: 'PJM’s campus pilots', at: 2 }, { t: 'The storage participation model', at: 3 }, { t: 'How much is coming', at: 4 }],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 3.8, 3.8, { label: { t: 'PJM dispatch signal', icon: 'gauge' } });
    s.water('ph', 0.4, 0.4, 0.8, 2.2, 1.6, 0.4, { label: { t: 'pumped storage hydro', icon: 'droplet' } });
    s.box('ph', 0.4, 0.4, 0, 2.2, 1.6, 0.8, 'rock');
    for (let i = 0; i < 3; i++) s.box('bat', 6.8 + i * 0.95, 0.6, 0, 0.8, 1.6, 0.9, 'teal', { k: 50 + i });
    s.label('bat:l', 8.2, 1.4, 0.9, { t: 'lithium-ion batteries', icon: 'battery' });
    s.cyl('fly', 1.4, 7.6, 0, 0.55, 0.7, 'steel', { label: { t: 'flywheel', icon: 'cog' } });
    s.cyl('wh', 4.4, 8.0, 0, 0.35, 1.1, 'white', { label: { t: '105-gal water heater', icon: 'thermo' } });
    homes(s, 'ev', 7.0, 7.0, { t: 'EVs and home batteries', icon: 'car' });
    for (const [id, a] of [['c1', [1.6, 2.0]], ['c2', [8.0, 2.2]], ['c3', [1.4, 7.6]], ['c4', [4.4, 8.0]], ['c5', [7.6, 7.0]]]) s.flow(id, [[4.7, 4.6, 0.6], [...a, 0.6]], 'electric', { cls: 'fast' });
    s.card('kinds', 'FORMS OF STORAGE', list([['Pumped storage hydro', 'pump water uphill, release later'], ['Lithium-ion batteries', 'respond in under 1 second'], ['Flywheels', 'spinning mass, very fast'], ['Thermal', 'water and space heaters'], ['Electric vehicles', 'batteries on wheels']], { gap: 28 }), { w: 300, h: 160, from: 1, until: 1 });
    s.card('mw', 'QUALIFIED IN PJM MARKETS (MW)', bars([{ label: 'pumped hydro', value: 5000, color: '#9fcdf0' }, { label: 'battery + flywheel', value: 420, color: '#9fdcd3' }, { label: 'behind the meter', value: 200, color: '#e4e0d8' }], { w: 300, labelW: 112, max: 5200, fmt: (v) => '~' + v.toLocaleString('en-US'), note: 'Advanced Technology brochure, 2026' }), { w: 310, h: 120, from: 4, until: 4 });
  },
  steps: [
    {
      short: 'Why', tag: 'CONCEPT', title: 'Smoothing out the weather',
      body: ['As more wind and solar join the grid, output swings with the weather. Storage keeps supply stable when those resources change, or when traditional units are unavailable.',
        'It also makes better use of existing wires and plants, charging when power is plentiful and discharging when it is needed.'],
      focus: ['pjm', 'bat', 'ph'], flows: ['c1', 'c2'], stats: { kind: 'flexibility' },
    },
    {
      short: 'Forms', tag: 'CONCEPT', title: 'Many ways to store energy',
      body: ['Storage includes lithium-ion batteries, pumped storage hydro, flywheels, thermal storage such as water and space heaters, and electric vehicles.'],
      focus: ['ph', 'bat', 'fly', 'wh', 'ev'], flows: ['c1', 'c2', 'c3', 'c4', 'c5'], stats: { kind: 'batteries · hydro · flywheel · thermal · EV' },
    },
    {
      short: 'Pilots', tag: 'NUMBERS', title: 'Tested on PJM’s own campus',
      body: ['A 2 MW lithium-ion array at PJM, owned by an AES subsidiary, showed it could change output in under a second to balance short-term swings. Since then over 300 MW of battery systems have been built across PJM.',
        'Another pilot has a 105-gallon electric water heater heat a building’s water while following price and regulation signals.'],
      focus: ['bat', 'wh', 'pjm'], flows: ['c2', 'c4'], stats: { kind: 'campus pilots', mw: '2 MW pilot → 300+ MW' },
    },
    {
      short: 'Rules', tag: 'METHOD', title: 'A market model for storage',
      body: ['Lessons from the pilots shaped PJM market rules and informed FERC. Since December 2019, the Energy Storage Resource model lets storage offer every service it can, including being dispatched, and setting price, at negative megawatts (charging).',
        'A hybrid model lets several technologies behind one connection point, such as solar plus storage, operate as a single unit.'],
      focus: ['bat', 'pjm'], flows: ['c2'], stats: { kind: 'ESR + hybrid models' },
    },
    {
      short: 'Growth', tag: 'NUMBERS', title: 'What is here and what is coming',
      body: ['About 5,000 MW of pumped hydro, 420 MW of grid batteries and flywheels, and about 200 MW behind the meter qualify for PJM markets today.',
        'Nearly 7,000 MW of stand-alone and hybrid storage had cleared to start building as of early 2026, with more than 20,000 MW in the interconnection transition.'],
      focus: ['ph', 'bat'], flows: ['c1', 'c2'], stats: { mw: '~5,600 MW today; ~7,000 MW cleared to build' },
    },
  ],
};
