import { table } from './cards.js';
import { smooth } from './common.js';
import { plant, building, control, src } from './kit.js';

// From learn.pjm.com Ancillary Services Market, Regulation Market, Reserves and the Black Start FAQ.
const sig = (pts, c) => `<path d="${smooth(pts.map((v, i) => [24 + i * 13, 90 - v * 40]))}" fill="none" stroke="${c}" stroke-width="2.2"/>`;
const regCard = `<path class="ax" d="M24,90H290"/>${sig([0, .2, .1, .5, .3, .6, .4, .2, -.1, -.3, -.2, 0, .3, .5, .4, .1, -.2, -.4, -.3, -.1, 0], '#e5534b')}${sig([0, .05, .12, .2, .28, .34, .38, .38, .34, .26, .16, .06, 0, -.06, -.1, -.12, -.12, -.1, -.06, -.02, 0], '#5f9ccb')}
  <text x="24" y="140" style="font-size:9px;font-weight:700;fill:#e5534b">Reg D: fast car-share</text><text x="160" y="140" style="font-size:9px;font-weight:700;fill:#5f9ccb">Reg A: steady city bus</text><text x="24" y="40" style="font-size:8.5px">conceptual signals, not real data</text>`;

export default {
  id: 'ancillary', title: 'Regulation, Reserves & Black Start', icon: 'gauge', time: 8, level: 'Intermediate',
  tagline: 'The small, fast markets that hold frequency at 60 Hz and cover the sudden loss of a big plant.',
  src: [src('Ancillary Services Market', 'three-priorities/buying-and-selling-energy/ancillary-services-market.aspx'), src('Regulation Market', 'three-priorities/buying-and-selling-energy/ancillary-services-market/regulation-market.aspx'), src('Reserves', 'three-priorities/buying-and-selling-energy/ancillary-services-market/reserves.aspx'), src('What are Black Start Services?', 'three-priorities/buying-and-selling-energy/markets-faqs/what-are-black-start-services.aspx')],
  stats: [{ id: 'svc', label: 'Service', icon: 'gauge' }, { id: 'speed', label: 'Response', icon: 'clock' }],
  legend: [['#e5534b', 'Reg D (fast)'], ['#5f9ccb', 'Reg A (slow)']],
  learn: [
    { t: 'Small tips vs big tips of the scale', at: 0 }, { t: 'Regulation and ACE', at: 1 }, { t: 'Reg A and Reg D signals', at: 2 },
    { t: 'The five reserve types', at: 3 }, { t: 'Shortage pricing', at: 4 }, { t: 'Black start: outside the market', at: 5 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'pjm', 3.8, 3.8, { label: { t: 'automatic generation control', icon: 'gauge' } });
    plant(s, 'steam', 0.4, 0.4, { t: 'steam unit', icon: 'factory' }, { color: 'orange' });
    s.cyl('ct', 3.4, 1.0, 0, 0.5, 1.0, 'red', { label: { t: 'combustion turbine', icon: 'flame' } });
    s.water('hyd', 5.0, 0.4, 0, 1.6, 1.2, 0.4, { label: { t: 'hydro', icon: 'droplet' } });
    s.box('bat', 7.8, 0.8, 0, 1.2, 0.9, 0.8, 'teal', { label: { t: 'battery storage', icon: 'battery' } });
    building(s, 'dr', 7.6, 6.6, { t: 'demand response', icon: 'factory' }, { h: 1.3, color: 'violet' });
    plant(s, 'bs', 0.6, 7.2, { t: 'black start unit', icon: 'battery' }, { color: 'grey', from: 5 });
    for (const [id, a, c] of [['s1', [1.2, 1.7], ''], ['s2', [3.4, 1.5], ''], ['s3', [5.8, 1.6], 'fast'], ['s4', [8.4, 1.7], 'fast'], ['s5', [7.8, 6.6], 'fast']]) s.flow(id, [[4.7, 3.8, 0.9], [...a, 0.9]], 'cash', { cls: c });
    s.card('reg', 'TWO REGULATION SIGNALS', regCard, { w: 300, h: 150, from: 2, until: 2 });
    s.card('res', 'RESERVE TYPES (LEARNING CENTER)', table(['Type', 'Within', 'From'], [['Operating', '30 min', 'online or offline gens, DR'], ['Primary', '10 min', 'online or offline gens, DR'], ['Synchronized', '10 min', 'online gens, DR'], ['Quick Start', '10 min', 'offline gens'], ['Supplemental', '10–30 min', 'online or offline gens, DR']], { cols: [12, 96, 150], W: 300 }), { w: 310, h: 150, from: 3, until: 3 });
  },
  steps: [
    {
      short: 'The scale', tag: 'CONCEPT', title: 'Small tips and big tips',
      body: ['Balancing the system means matching supply and demand at 60 Hz, like keeping a scale level. Ancillary services help balance it as power moves from generators to consumers.',
        'Regulation handles small, constant tips between load and generation. Reserves recover the balance after a big tip, such as the loss of a large generator.'],
      focus: ['pjm'], stats: { svc: 'regulation + reserves' },
    },
    {
      short: 'Regulation', tag: 'CONCEPT', title: 'Following an automated signal',
      body: ['Regulation pays resources that can raise or lower output or consumption in response to an automated signal. Its technical goal is to keep the Area Control Error (ACE), the gap between scheduled and actual generation adjusted for frequency, within bounds.',
        'It tracks moment-to-moment changes in use, corrects unintended generation swings and manages the gap between scheduled and actual power flows. Steam units, combustion turbines, hydro, storage and demand response all take part.'],
      focus: ['steam', 'ct', 'hyd', 'bat', 'dr', 'pjm'], flows: ['s1', 's2', 's3', 's4', 's5'], stats: { svc: 'Regulation', speed: 'seconds' },
    },
    {
      short: 'Reg A / Reg D', tag: 'CONCEPT', title: 'The bus and the car-share',
      body: ['PJM sends two signals. Regulation A is slower and recovers larger, longer swings, like a city bus that moves many people steadily. Regulation D is fast and dynamic, needing near-instant response, like a car-share.',
        'Each resource follows one signal based on its abilities; the two work together. Batteries and flywheels suit Reg D; big thermal units suit Reg A.'],
      focus: ['bat', 'steam', 'pjm'], flows: ['s1', 's4'], stats: { svc: 'Reg A / Reg D', speed: 'fast vs steady' },
    },
    {
      short: 'Reserves', tag: 'CONCEPT', title: 'The spare tire',
      body: ['Reserves are supplies not in use now but available quickly if generation is lost unexpectedly. Operating reserve is available within 30 minutes; primary reserve within 10. Synchronized reserve is the part of primary already connected to the grid; quick start is the part from offline units.',
        'Supplemental reserve arrives in 10 to 30 minutes. Demand response can count toward most types.'],
      callout: { k: 'know', t: 'PJM reformed reserves in October 2022: it now clears Synchronized, Non-Synchronized and 30-minute Secondary Reserves in both Day-Ahead and Real-Time.' },
      focus: ['ct', 'hyd', 'dr', 'steam'], flows: ['s2', 's3', 's5'], stats: { svc: 'Reserves', speed: '10 or 30 minutes' },
    },
    {
      short: 'Shortage', tag: 'PROBLEM', title: 'When reserves run short',
      body: ['If PJM cannot meet its reserve requirement it enters shortage pricing. Reserve and energy prices rise to show how tight the system really is.',
        'High prices at those moments attract every available resource to respond, which helps restore reliability.'],
      focus: ['pjm'], flows: ['s1', 's2', 's3', 's4', 's5'], stats: { svc: 'shortage pricing' },
    },
    {
      short: 'Black start', tag: 'CONCEPT', title: 'Restarting from total darkness',
      body: ['If the whole PJM area lost power, designated Black Start units can restart without any outside electricity and begin restoring the grid.',
        'Unlike regulation and synchronized reserve, black start is not bought through a market. Units are paid under Tariff Schedule 6A; the rules are in Manual 12, section 4.6.'],
      focus: ['bs'], stats: { svc: 'Black start', speed: 'restoration' },
    },
  ],
};
