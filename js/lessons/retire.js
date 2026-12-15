import { list } from './cards.js';
import { plant, towers, control, src } from './kit.js';

// From learn.pjm.com "Explaining Power Plant Retirements in PJM".
export default {
  id: 'retire', title: 'Power Plant Retirements', icon: 'flame', time: 5, level: 'Beginner',
  tagline: 'Owners decide when a plant closes. PJM’s job is to keep the grid reliable when it does.',
  src: [src('Explaining Power Plant Retirements in PJM', 'three-priorities/planning-for-the-future/explaining-power-plant-retirements.aspx')],
  stats: [{ id: 'step', label: 'Step', icon: 'doc' }, { id: 'when', label: 'Timing', icon: 'clock' }],
  legend: [['#e8a33a', 'power']],
  learn: [{ t: 'Why plants retire', at: 0 }, { t: 'What PJM can and cannot do', at: 1 }, { t: 'Notice and reliability study', at: 2 }, { t: 'Reliability-must-run requests', at: 3 }, { t: 'Rescinding and tracking', at: 4 }],
  build(s) {
    s.floor(10, 10, 'grass');
    plant(s, 'old', 0.6, 0.6, { t: 'aging plant', icon: 'factory' }, { color: 'grey' });
    plant(s, 'new', 0.6, 6.8, { t: 'newer, cheaper resources', icon: 'sun' }, { color: 'green' });
    control(s, 'pjm', 4.2, 3.6, { label: { t: 'PJM reliability analysis', icon: 'shield' } });
    towers(s, 'tx', [[6.6, 2.0], [6.6, 4.4]]);
    s.label('tx:l', 7.6, 3.2, 3.2, { t: 'upgrade built by TO', icon: 'tower' }, { from: 3 });
    s.box('city', 7.4, 6.6, 0, 1.6, 1.4, 2.0, 'steel', { label: { t: 'load', icon: 'house' } });
    s.flow('f', [[2.1, 1.4, 0.5], [6.6, 2.0, 2.6], [6.6, 4.4, 2.6], [7.8, 6.6, 0.5]], 'hv', { until: 3 });
    s.flow('f2', [[2.1, 7.4, 0.5], [7.4, 7.2, 0.5]], 'hv');
    s.card('why', 'WHY PLANTS RETIRE', list([['Economics', 'can’t compete with more efficient resources'], ['Environmental rules', 'upgrades too costly, or retirement required by law'], ['Age and upkeep', 'rising maintenance costs']], { gap: 34 }), { w: 300, h: 130, from: 0, until: 0 });
  },
  steps: [
    {
      short: 'Why', tag: 'CONCEPT', title: 'Plants close for business reasons',
      body: ['Some plants can no longer compete with more efficient resources. Others cannot meet environmental rules at a competitive cost, or are required by law to close. Age and maintenance costs add up too.'],
      focus: ['old', 'new'], flows: ['f', 'f2'], stats: { step: 'owner decides' },
    },
    {
      short: 'PJM’s role', tag: 'CONCEPT', title: 'Neutral, but responsible for reliability',
      body: ['PJM has no stake in keeping a plant open or closing it, and no authority to order a plant to keep running.',
        'Its job is to find transmission solutions so the owner can retire as requested without threatening reliable supply.'],
      focus: ['pjm', 'old'], flows: ['f'], stats: { step: 'PJM checks reliability' },
    },
    {
      short: 'Notice', tag: 'METHOD', title: 'Two quarters’ notice',
      body: ['An owner considering retirement must notify PJM at least two quarters before the deactivation date. PJM and the transmission owners finish a reliability analysis in the following quarter.',
        'The analysis checks whether lines would overload or voltage would sag without the plant.'],
      focus: ['pjm', 'old', 'tx'], flows: ['f'], stats: { step: 'notice + analysis', when: '≥ 2 quarters ahead' },
    },
    {
      short: 'RMR', tag: 'TRADE-OFF', title: 'Asking a plant to stay a while',
      body: ['If the grid needs it, PJM may order transmission owners to build upgrades. While they are built, PJM may formally request that the owner keep running under FERC-authorized rates, often called reliability-must-run.',
        'The owner can agree, since PJM cannot compel it. Retiring can take months or years.'],
      focus: ['old', 'tx', 'pjm'], flows: ['f'], stats: { step: 'upgrades + RMR request', when: 'until upgrades finish' },
    },
    {
      short: 'Tracking', tag: 'CONCEPT', title: 'Changing course, in public',
      body: ['Owners sometimes rescind a deactivation request and keep running. PJM’s Generation Deactivations page lists requests by state, fuel, zone, analysis status or unit name.',
        'Retirements and the upgrades they trigger are folded into RTEP and reviewed at TEAC; the rules are in the Tariff and Manual 14D.'],
      focus: ['new', 'city', 'pjm'], flows: ['f2'], stats: { step: 'RTEP, TEAC' },
    },
  ],
};
