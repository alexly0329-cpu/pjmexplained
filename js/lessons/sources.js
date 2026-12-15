import { list, table } from './cards.js';
import { plant, src } from './kit.js';
import { flywheel } from './common.js';

// From learn.pjm.com/electricity-basics/generation-sources and the Gas/Electric page (gas passed coal in 2015).
export default {
  id: 'sources', title: 'Generation Sources', icon: 'flame', time: 7, level: 'Beginner',
  tagline: 'Every way PJM’s generators make electricity, from coal boilers to landfill methane, and the one trick they almost all share.',
  src: [src('Generation Sources', 'electricity-basics/generation-sources.aspx'), src('Alternative & Renewable Generation', 'energy-innovations/alternative-renewable-gen.aspx')],
  stats: [{ id: 'prim', label: 'Primary energy', icon: 'flame' }, { id: 'how', label: 'What spins the shaft', icon: 'cog' }, { id: 'kind', label: 'Fuel type', icon: 'layers' }],
  legend: [['#9aa3ad', 'steam'], ['#2a9d8f', 'gas'], ['#2f86ce', 'water'], ['#e8a33a', 'electricity']],
  learn: [
    { t: 'How a generator turns motion into current', at: 0 }, { t: 'The steam cycle behind coal, gas and nuclear', at: 1 },
    { t: 'Hydro and pumped storage', at: 2 }, { t: 'Wind and solar', at: 3 }, { t: 'Waste-based sources: methane, wood, biomass, solid waste', at: 4 },
    { t: 'Conventional vs renewable, and today’s fuel mix', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    s.raw('gen', flywheel(5, 5, 0.02, 1.1, '2.4s'), { k: 8 });
    s.label('gen:l', 5, 5, 0.4, { t: 'generator: magnet spins in wire coils', icon: 'cog' }, { from: 0 });
    plant(s, 'coal', 0.4, 0.5, { t: 'coal', icon: 'flame' }, { color: 'black' });
    plant(s, 'gas', 2.6, 0.5, { t: 'natural gas', icon: 'flame' }, { color: 'orange' });
    s.dome('nuc', 5.3, 1.1, 0, 0.75, 1.0, 0.6, 'violet', { label: { t: 'nuclear', icon: 'atom' } });
    s.water('hydro', 7.4, 0.4, 0, 2.0, 1.6, 0.5, { label: { t: 'hydro & pumped storage', icon: 'droplet' } });
    s.cyl('wind', 8.6, 4.6, 0, 0.12, 2.6, 'white', { label: { t: 'wind', icon: 'wind' } });
    s.box('solar', 7.6, 7.0, 0.2, 1.8, 1.4, 0.08, 'panel', { label: { t: 'solar', icon: 'sun' } });
    s.box('waste', 0.6, 7.4, 0, 2.0, 1.4, 0.5, 'dirt', { label: { t: 'methane, wood, biomass, waste', icon: 'sparkle' } });
    s.flow('f-steam', [[1.2, 1.9, 0.3], [5, 5, 0.3]], 'steam');
    s.flow('f-gas', [[3.4, 1.9, 0.3], [5, 5, 0.3]], 'gas');
    s.flow('f-nuc', [[5.3, 1.9, 0.3], [5, 5, 0.3]], 'steam');
    s.flow('f-water', [[8.2, 2.0, 0.3], [5.6, 4.8, 0.3]], 'water');
    s.flow('f-wind', [[8.6, 4.8, 0.3], [5.8, 5.0, 0.3]], 'electric');
    s.flow('f-sun', [[8.4, 7.0, 0.3], [5.8, 5.6, 0.3]], 'electric');
    s.flow('f-waste', [[2.6, 7.6, 0.3], [4.4, 5.6, 0.3]], 'gas');
    s.card('mix', 'FUEL TYPES IN PJM', table(['Conventional', 'Renewable'], [['coal', 'wind'], ['natural gas', 'solar'], ['oil', 'hydro'], ['nuclear', 'geothermal, tidal'], ['cannot be replenished', 'replenished naturally']], { cols: [12, 150], W: 290 }), { w: 300, h: 148, from: 5, until: 5 });
    s.card('waste2', 'FROM WASTE TO WATTS', list([['Captured methane', 'landfill gas piped off and burned'], ['Wood waste', 'pulp liquids; ties, poles, chips'], ['Biomass', 'scrap wood, crops, residues'], ['Solid waste', 'burned as a fuel']], { gap: 31 }), { w: 300, h: 156, from: 4, until: 4 });
  },
  steps: [
    {
      short: 'The generator', tag: 'CONCEPT', title: 'Move a magnet near a wire',
      body: ['Electricity is produced when a magnet moves near a wire and pushes a steady flow of electrons. That flow is electric current. Any device that does this is a generator.',
        'A primary source (wind, gas, water, steam) spins a turbine attached to the generator’s shaft, which rotates the magnet inside coils of wire. Generation is the first step in delivering power.'],
      callout: { k: 'key', t: 'Nearly every source on the floor just finds a different way to spin the same shaft. Solar panels are the exception.' },
      focus: ['gen'], stats: { how: 'turbine on a shaft' },
    },
    {
      short: 'Steam plants', tag: 'CONCEPT', title: 'Boil water, spin a turbine',
      body: ['Coal is mined rock made mostly of carbonized plant matter. It is burned in a furnace with a boiler; the heat makes steam, the steam spins the turbine.',
        'Natural gas is burned the same way, or its hot exhaust turns a turbine directly. Industrial processes also produce “other gas” that can be burned. Nuclear plants split uranium atoms (fission) for the heat; the steam does the rest.'],
      focus: ['coal', 'gas', 'nuc', 'gen'], flows: ['f-steam', 'f-gas', 'f-nuc'], stats: { prim: 'coal, gas, uranium', how: 'steam or hot gas', kind: 'conventional' },
    },
    {
      short: 'Hydro', tag: 'CONCEPT', title: 'Falling water, and water lifted twice',
      body: ['A dam blocks a river and forces water through a narrow passage. The water speeds up, spins a turbine, and the turbine turns the generator.',
        'Pumped storage pumps water up into a reservoir during off-peak hours and lets it flow back down through the turbines during peak hours.'],
      callout: { k: 'know', t: 'Pumped storage is a battery made of water. PJM has about 5,000 MW of it, far more than its grid batteries.' },
      focus: ['hydro', 'gen'], flows: ['f-water'], stats: { prim: 'falling water', how: 'water turbine', kind: 'renewable' },
    },
    {
      short: 'Wind & sun', tag: 'CONCEPT', title: 'Blades and crystals',
      body: ['Wind turns turbine blades like a pinwheel; the rotation drives a generator.',
        'Solar panels contain crystals that produce a current when sunlight strikes them, with no moving parts at all. Panels sit on roofs or in large ground arrays.'],
      focus: ['wind', 'solar', 'gen'], flows: ['f-wind', 'f-sun'], stats: { prim: 'wind, sunlight', how: 'blades / none (solar)', kind: 'renewable' },
    },
    {
      short: 'Waste fuels', tag: 'CONCEPT', title: 'Burning what we throw away',
      body: ['Methane rises in landfills as trash decomposes; pipes collect it and it is burned for power. Wood waste includes liquids from pulp and paper mills and solids like railroad ties, utility poles and chips.',
        'Biomass covers organic material such as scrap wood, crops and residues, as solids, liquids or gases. Solid waste plants burn trash as fuel.'],
      focus: ['waste', 'gen'], flows: ['f-waste'], stats: { prim: 'waste & organic matter', how: 'combustion → steam', kind: 'renewable / alternative' },
    },
    {
      short: 'Fuel mix', tag: 'NUMBERS', title: 'Conventional vs renewable',
      body: ['Conventional fuels (coal, natural gas, oil, nuclear material) cannot be replenished once used. Renewables (wind, solar, hydro, geothermal heat, tides) can.',
        'Together they form PJM’s generation fuel mix, shown live on the Markets & Operations page. Coal led for decades; natural gas passed it as PJM’s leading fuel in 2015 and is now by far the largest type.'],
      callout: { k: 'key', t: 'Most power on the PJM grid still comes from coal, gas, nuclear and oil generators, while renewables keep growing.' },
      focus: ['coal', 'gas', 'nuc', 'hydro', 'wind', 'solar', 'waste'], stats: { kind: 'gas is #1 since 2015' },
    },
  ],
};
