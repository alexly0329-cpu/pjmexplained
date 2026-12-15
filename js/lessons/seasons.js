import { table, list } from './cards.js';
import { plant, homes, towers, control, src } from './kit.js';

// From learn.pjm.com "How PJM Prepares for Summer and Winter".
export default {
  id: 'seasons', title: 'Getting Ready for Summer & Winter', icon: 'thermo', time: 6, level: 'Beginner',
  tagline: 'Heat waves and deep freezes stress different parts of the grid. Here is what PJM checks before each season.',
  src: [src('How PJM Prepares for Summer and Winter', 'three-priorities/keeping-the-lights-on/how-pjm-prepares-for-summer-winter.aspx')],
  stats: [{ id: 'season', label: 'Season', icon: 'thermo' }, { id: 'risk', label: 'Main risk', icon: 'zap' }, { id: 'fix', label: 'Mitigation', icon: 'shield' }],
  legend: [['#e5534b', 'summer stress'], ['#5f9ccb', 'winter stress']],
  learn: [
    { t: 'Studies, NERC assessments, seminars and drills', at: 0 }, { t: 'Summer risks', at: 1 }, { t: 'Summer mitigations', at: 2 },
    { t: 'Winter risks', at: 3 }, { t: 'Winter mitigations', at: 4 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 3.8, 3.8);
    plant(s, 'gas', 0.4, 0.4, { t: 'gas plant', icon: 'flame' }, { color: 'orange' });
    s.cyl('wind', 7.4, 1.2, 0, 0.12, 2.6, 'white', { label: { t: 'wind', icon: 'wind' } });
    s.box('solar', 7.6, 3.4, 0.2, 1.8, 1.4, 0.08, 'panel', { label: { t: 'solar', icon: 'sun' } });
    towers(s, 'tx', [[2.4, 6.0], [4.4, 6.6]]);
    homes(s, 'home', 6.0, 7.4, { t: 'homes', icon: 'house' });
    s.card('prep', 'BEFORE EVERY SEASON', list([['Operations Assessment Task Force', 'studies: load forecast, capacity'], ['NERC Summer / Winter Assessments', 'PJM contributes and reviews'], ['Operator training seminars', 'plants, grid, other facilities'], ['Emergency drills', 'with members and states'], ['Manual and plan reviews', 'with stakeholders, commissions']], { gap: 27 }), { w: 300, h: 168, from: 0, until: 0 });
    s.card('sum', 'SUMMER', table(['Challenge', 'How PJM addresses it'], [['A/C drives the year’s peak', 'demand response (A/C cycling)'], ['Heat waves load lines, wear gear', 'close monitoring, conservative ops'], ['Weaker wind', 'Capacity Performance'], ['Stronger solar', '7-day site-level solar forecast']], { cols: [12, 150], W: 300 }), { w: 310, h: 128, from: 1, until: 2 });
    s.card('win', 'WINTER', table(['Challenge', 'How PJM addresses it'], [['Gas needed for heat and power', 'fuel survey, firm fuel contracts'], ['Pipelines hit by severe weather', 'gas-electric coordination'], ['Ice and snow on equipment', 'monitoring, conservative ops'], ['Cold hampers unit start-up', 'pre-season start-up exercise'], ['Weak solar, strong wind', 'seasonal resources can pair up']], { cols: [12, 150], W: 300 }), { w: 310, h: 148, from: 3, until: 4 });
  },
  steps: [
    {
      short: 'Preparation', tag: 'METHOD', title: 'Getting ready, every year',
      body: ['Seasonal swings in demand challenge the grid’s balance. Preparation starts with the Operations Assessment Task Force (OATF), whose operating studies cover load forecasts and capacity reports.',
        'PJM also contributes to NERC’s Summer and Winter Reliability Assessments, runs annual operator training seminars, holds emergency drills and reviews manuals and plans with stakeholders and state commissions.'],
      focus: ['pjm'], stats: { fix: 'studies, seminars, drills' },
    },
    {
      short: 'Summer risks', tag: 'PROBLEM', title: 'Heat: the annual peak',
      body: ['Hot summers drive air conditioning, and summer usually sets the highest peak of the year. Long heat waves load up transmission lines and wear on equipment.',
        'Wind is weaker than in winter, while solar is stronger thanks to longer days.'],
      focus: ['home', 'tx', 'wind', 'solar'], stats: { season: 'summer', risk: 'A/C peak, heat on lines' },
    },
    {
      short: 'Summer fixes', tag: 'METHOD', title: 'Demand response and a solar forecast',
      body: ['More demand response is available in summer, including air-conditioner cycling programs that customers sign up for. Capacity Performance rules make sure committed units are truly available.',
        'PJM forecasts each solar site’s output for the next seven days and builds that into its commitments.'],
      focus: ['home', 'solar', 'pjm'], stats: { fix: 'DR, Capacity Performance, solar forecast' },
    },
    {
      short: 'Winter risks', tag: 'PROBLEM', title: 'Cold: gas, ice and stubborn starts',
      body: ['Cold weather drives heavy demand for natural gas, for home heating and for power plants at the same time. Severe weather can disrupt pipeline deliveries.',
        'Ice and snow build up on equipment, and deep cold can keep plants that are not already running from starting. Solar is weak; wind is at its strongest.'],
      callout: { k: 'warn', t: 'Winter is now PJM’s highest-risk season: gas supply and cold-weather starts caused most problems in recent winter storms.' },
      focus: ['gas', 'tx', 'wind'], stats: { season: 'winter', risk: 'gas supply, frozen equipment' },
    },
    {
      short: 'Winter fixes', tag: 'METHOD', title: 'Fuel surveys and start-up tests',
      body: ['Generators must complete a fuel survey and assure PJM of firm fuel contracts. PJM surveys units to confirm a pre-season start-up exercise.',
        'Market rules let seasonal resources, such as summer-strong solar and winter-strong wind, aggregate to offer year-round capacity.'],
      focus: ['gas', 'pjm', 'wind', 'solar'], stats: { fix: 'fuel survey, start-up tests, seasonal pairing' },
    },
  ],
};
