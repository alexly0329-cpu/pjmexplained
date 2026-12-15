import { list } from './cards.js';
import { plant, homes, control, building, src, PJ } from './kit.js';

// From the dashboard and seasonal pages of learn.pjm.com, the LSE compliance FAQ (Energy Emergency Actions),
// and PJM Manual 13: Emergency Operations for the sequence of procedures.
const LADDER = [
  ['Hot / Cold Weather Alert', 'days ahead: prepare units and staff'],
  ['Max Gen Emergency / Load Mgmt Alert', 'day ahead: may need emergency output, DR'],
  ['Demand response called', 'pre-emergency, then emergency reductions'],
  ['Maximum Generation Emergency Action', 'units to emergency maximum'],
  ['Voltage reduction', 'lower distribution voltage a few %'],
  ['Manual load dump', 'controlled rotating outages: last resort'],
];

export default {
  id: 'emergency', title: 'When the Grid Gets Tight', icon: 'zap', time: 7, level: 'Intermediate', track: 'deep',
  tagline: 'The ladder of alerts and actions PJM climbs before it ever cuts anyone’s power, and the prices that come with it.',
  src: [src('Markets & Operations Dashboard', 'electricity-basics/markets-ops-dashboard.aspx'), src('How PJM Prepares for Summer and Winter', 'three-priorities/keeping-the-lights-on/how-pjm-prepares-for-summer-winter.aspx'), ['Manual 13: Emergency Operations (PDF)', `${PJ}-/media/DotCom/documents/manuals/m13.pdf`]],
  stats: [{ id: 'rung', label: 'Rung', icon: 'layers' }, { id: 'who', label: 'Who acts', icon: 'users' }],
  legend: [['#e5534b', 'emergency action'], ['#e8a33a', 'power']],
  learn: [
    { t: 'Conservative operations before trouble', at: 0 }, { t: 'Alerts: weather and max gen', at: 1 }, { t: 'Demand response and emergency output', at: 2 },
    { t: 'Voltage reduction and load shed', at: 3 }, { t: 'Shortage pricing and Capacity Performance', at: 4 }, { t: 'Black start after a blackout', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 3.8, 3.8);
    plant(s, 'gen', 0.4, 0.4, { t: 'generators at max', icon: 'factory' }, { color: 'orange' });
    building(s, 'dr', 7.6, 0.8, { t: 'demand response site', icon: 'factory' }, { h: 1.5, color: 'teal' });
    homes(s, 'home', 0.6, 7.4, { t: 'customers', icon: 'house' });
    s.box('sub', 7.4, 6.8, 0, 1.2, 1.0, 0.7, 'concrete', { label: { t: 'utility substations', icon: 'cog' } });
    plant(s, 'bs', 4.4, 7.6, { t: 'black start unit', icon: 'battery' }, { color: 'violet', from: 5 });
    s.flow('f1', [[1.9, 1.1, 0.3], [4.0, 3.9, 0.3]], 'hv', { cls: 'fast' });
    s.flow('f2', [[5.6, 4.6, 0.3], [2.5, 7.4, 0.3]], 'ac');
    s.flow('cmd', [[5.4, 3.9, 0.9], [8.2, 1.9, 0.9]], 'cash');
    s.flow('cmd2', [[5.4, 5.2, 0.9], [7.8, 6.8, 0.9]], 'cash');
    s.flow('crank', [[5.2, 7.6, 0.3], [5.0, 5.2, 0.3]], 'hv', { from: 5 });
    s.card('lad', 'ESCALATION LADDER (SIMPLIFIED)', list(LADDER, { gap: 24, fills: ['#e9fc82', '#e9fc82', '#fde3a7', '#f0c08f', '#f2a79b', '#e5534b'] }), { w: 330, h: 180, from: 1, until: 3 });
  },
  steps: [
    {
      short: 'Conservative ops', tag: 'CONCEPT', title: 'Act long before the crisis',
      body: ['Most emergencies are avoided early. When weather or outages make the system tight, PJM monitors closely and takes conservative steps behind the scenes, such as starting units sooner and canceling planned maintenance.',
        'The Markets & Operations dashboard flags a subset of emergency procedures when they take effect: Hot and Cold Weather Alerts and Maximum Generation Emergency Alerts.'],
      focus: ['pjm'], stats: { rung: 'normal, conservative operations', who: 'PJM' },
    },
    {
      short: 'Alerts', tag: 'METHOD', title: 'Alerts: get ready',
      body: ['Hot and Cold Weather Alerts warn members ahead of extreme temperatures so generators prepare fuel, staff and equipment.',
        'A Maximum Generation Emergency or Load Management Alert, usually issued a day ahead, warns that PJM may need units above normal maximum output and may call demand response.'],
      callout: { k: 'know', t: 'Alerts cost nothing and cut no load. They exist so nobody is surprised by the next rung.' },
      focus: ['pjm', 'gen'], stats: { rung: 'alerts', who: 'PJM → members' },
    },
    {
      short: 'DR & max gen', tag: 'METHOD', title: 'Squeeze supply, trim demand',
      body: ['If reserves keep shrinking, PJM dispatches pre-emergency and emergency load management: demand response customers cut use as they agreed to.',
        'A Maximum Generation Emergency Action asks units to run at emergency maximum output. PJM may buy emergency energy from neighbors.'],
      focus: ['dr', 'gen', 'pjm'], flows: ['f1', 'cmd'], stats: { rung: 'load management, max gen', who: 'DR providers, generators' },
    },
    {
      short: 'Last resorts', tag: 'PROBLEM', title: 'Lower voltage, then rotate outages',
      body: ['Next, utilities can reduce distribution voltage by a few percent, which trims demand without most customers noticing.',
        'The final rung is a manual load dump: utilities interrupt blocks of customers in controlled, rotating outages so the whole grid does not collapse. Only PJM, as Reliability Coordinator or Balancing Authority, declares the matching NERC Energy Emergency Actions.'],
      callout: { k: 'warn', t: 'Rotating outages are rare and deliberate. They protect against an uncontrolled blackout, which would take far longer to restore.' },
      focus: ['sub', 'home', 'pjm'], flows: ['cmd2', 'f2'], stats: { rung: 'voltage reduction, load dump', who: 'utilities, on PJM’s order' },
    },
    {
      short: 'Prices', tag: 'CONCEPT', title: 'Scarcity shows up in prices',
      body: ['If PJM cannot meet its reserve requirement it enters shortage pricing: energy and reserve prices rise to reflect the true state of the system, which draws in every resource that can respond.',
        'In emergencies PJM also calls on Capacity Performance resources and assesses how each one performs. Units that fail to deliver pay penalties; those that over-perform earn them.'],
      focus: ['gen', 'dr', 'pjm'], flows: ['f1'], stats: { rung: 'shortage pricing, performance assessment' },
    },
    {
      short: 'Black start', tag: 'CONCEPT', title: 'If the lights do go out',
      body: ['After a blackout, the grid has to restart from scratch. Black start units can start without outside power and energize lines so other plants can restart.',
        'Black start is not a market. Units are selected and paid a cost-based rate under Schedule 6A of the tariff, and must be tested regularly (Manual 12 and NERC EOP standards).'],
      focus: ['bs', 'pjm'], flows: ['crank'], stats: { rung: 'restoration', who: 'black start units' },
    },
  ],
};
