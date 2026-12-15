import { table, list } from './cards.js';
import { plant, towers, sub, homes, src } from './kit.js';

// From learn.pjm.com/electricity-basics/transmission-distribution and PJM's "How Transmission Works" material.
export default {
  id: 'wires', title: 'Transmission & Distribution', icon: 'tower', time: 6, level: 'Beginner',
  tagline: 'Highway and city street: two wire systems that differ mainly in voltage, and why the voltage keeps changing.',
  src: [src('Transmission & Distribution', 'electricity-basics/transmission-distribution.aspx')],
  stats: [{ id: 'v', label: 'Voltage', icon: 'zap' }, { id: 'sys', label: 'System', icon: 'tower' }, { id: 'who', label: 'Who operates it', icon: 'users' }],
  legend: [['#e8a33a', 'transmission'], ['#7c63d0', 'distribution']],
  learn: [
    { t: 'The one real difference: voltage', at: 0 }, { t: 'Why power is moved at high voltage', at: 1 },
    { t: 'Transmission voltage classes in PJM', at: 2 }, { t: 'What a substation does', at: 3 },
    { t: 'Distribution down to the house', at: 4 }, { t: 'Who owns, who operates', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    plant(s, 'gen', 0.3, 0.4, { t: 'generator 2–24 kV', icon: 'factory' }, { color: 'orange' });
    sub(s, 'up', 2.3, 0.6, { t: 'step-up', icon: 'cog' });
    towers(s, 'big', [[4.0, 1.1], [5.6, 1.1]], { h: 3.4 });
    s.label('big:l', 4.8, 1.1, 3.6, { t: '345–765 kV', icon: 'tower' }, {});
    towers(s, 'mid', [[7.0, 1.1]], { h: 2.5 });
    s.label('mid:l', 7.0, 1.1, 2.8, { t: '138–230 kV', icon: 'tower' }, {});
    sub(s, 'down', 8.2, 2.4, { t: 'step-down substation', icon: 'cog' });
    s.cyl('pole', 6.6, 5.2, 0, 0.12, 1.7, 'rock', { label: { t: 'distribution ~13 kV', icon: 'zap' } });
    s.cyl('xf', 6.75, 5.05, 1.2, 0.22, 0.35, 'grey', { k: 30 });
    homes(s, 'home', 3.8, 7.2, { t: 'home ~110–120 V', icon: 'house' });
    s.flow('f-up', [[1.8, 1.1, 0.05], [2.3, 1.1, 0.05]], 'hv');
    s.flow('f-tx', [[3.4, 1.1, 0.7], [4.0, 1.1, 3.1], [5.6, 1.1, 3.1], [7.0, 1.1, 2.2], [8.7, 2.4, 0.7]], 'hv');
    s.flow('f-dx', [[8.7, 3.4, 0.05], [6.6, 5.2, 0.05], [6.6, 7.2, 0.05], [5.7, 7.2, 0.05]], 'ac');
    s.card('cls', 'TRANSMISSION VS DISTRIBUTION', table(['', 'Transmission', 'Distribution'], [['Voltage', '100 kV and up', '~13 kV (4–35 kV)'], ['Job', 'bulk, long distance', 'last leg, local'], ['Looks like', 'tall steel towers', 'wood poles'], ['Metaphor', 'interstate highway', 'city street'], ['PJM role', 'directs it', 'none']], { cols: [12, 74, 178], W: 296 }), { w: 304, h: 152, from: 0, until: 0 });
    s.card('subcard', 'INSIDE A SUBSTATION', list([['Transformers', 'change the voltage up or down'], ['Circuit breakers', 'cut flow when a fault occurs'], ['Switches', 'route power, isolate equipment'], ['Relays', 'sense faults, trip the breakers'], ['Capacitor banks', 'support voltage']], { gap: 26 }), { w: 290, h: 162, from: 3, until: 3 });
  },
  steps: [
    {
      short: 'Two systems', tag: 'CONCEPT', title: 'Same wires idea, different voltage',
      body: ['Transmission and distribution are the two stages of carrying electricity over poles and wires from generators to homes and businesses. Together they make up what is commonly called “the grid.”',
        'The primary distinction between the two is the voltage at which electricity moves. Lines run overhead or, sometimes, underground.'],
      flows: ['f-up', 'f-tx', 'f-dx'], stats: { sys: 'Both' },
    },
    {
      short: 'Why high voltage', tag: 'CONCEPT', title: 'Raise the voltage, cut the losses',
      body: ['Wires heat up in proportion to the square of the current they carry. For the same power, raising the voltage lowers the current, so far less energy is lost as heat on long runs.',
        'A step-up transformer next to the plant raises the generator’s output, typically 2 to 24 kV, to transmission level before it leaves the site.'],
      callout: { k: 'know', t: 'Even so, the U.S. loses roughly 5% of electricity in transmission and distribution (U.S. EIA estimate).' },
      focus: ['gen', 'up'], flows: ['f-up'], stats: { v: '2–24 kV → 100+ kV', sys: 'Generation to transmission' },
    },
    {
      short: 'Highway', tag: 'CONCEPT', title: 'Transmission: bulk power, long distance',
      body: ['Transmission moves bulk electricity from generation sites over long distances to substations near demand. Lines, transformers and substations at 100 kV and above count as transmission.',
        'You can tell lines apart by size: 138–230 kV lines hang on smaller structures; 345, 500 and 765 kV lines on the tall steel towers. Power on these lines is three-phase alternating current, carried on three sets of wires.'],
      callout: { k: 'key', t: 'Transmission voltage is too high to deliver to a home or business. It must be stepped down first.' },
      focus: ['big', 'mid'], flows: ['f-tx'], stats: { v: '100 kV and above', sys: 'Transmission', who: 'Transmission owners; PJM directs' },
    },
    {
      short: 'Substation', tag: 'CONCEPT', title: 'Where the voltage is “stepped down”',
      body: ['Near towns, substations use transformers to reduce, or “step down,” the voltage and feed it into distribution lines.',
        'A substation is also the grid’s switchyard. Breakers, switches and protective relays let operators route power and isolate faults in a fraction of a second.'],
      focus: ['down'], stats: { v: '100+ kV → ~13 kV', sys: 'Transmission to distribution' },
    },
    {
      short: 'City street', tag: 'CONCEPT', title: 'Distribution: the last leg',
      body: ['Distribution lines are the ones you see along streets. They run at about 13 kV, a level that can be delivered to a neighborhood.',
        'A pole-top or pad-mounted transformer steps it down once more for the house. PJM describes a typical household as running on 110 volts; outlets are usually rated 120 V, with 240 V for big appliances.'],
      focus: ['pole', 'xf', 'home'], flows: ['f-dx'], stats: { v: '~13 kV → 110–120 V', sys: 'Distribution', who: 'Local utility' },
    },
    {
      short: 'Who runs it', tag: 'CONCEPT', title: 'Owners own, PJM directs',
      body: ['Transmission owners (mostly utilities) own and maintain the high-voltage lines. PJM does not own any of them; it directs how power flows across them and plans what new lines are needed.',
        'Distribution belongs to the local utility and is regulated by the state. If a storm takes down your street’s line, your utility fixes it, not PJM.'],
      callout: { k: 'key', t: 'PJM’s footprint covers 88,417 miles of transmission. The distribution network under it is many times longer.' },
      focus: ['big', 'mid', 'down', 'pole'], flows: ['f-tx', 'f-dx'], stats: { who: 'TOs own; PJM directs; utilities distribute' },
    },
  ],
};
