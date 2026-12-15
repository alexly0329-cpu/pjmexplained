import { smooth } from './common.js';
import { homes, building, src } from './kit.js';

// Shapes follow learn.pjm.com "How Energy Use Varies with the Seasons". Values are illustrative shares of the daily peak.
const WIN = [.70, .66, .64, .64, .67, .78, .90, .96, .94, .88, .84, .82, .80, .79, .79, .81, .88, .98, 1, .98, .94, .88, .80, .74, .70];
const SUM = [.62, .58, .55, .53, .53, .55, .60, .66, .72, .78, .84, .89, .93, .96, .98, 1, 1, .99, .96, .92, .88, .82, .75, .68, .62];
const X = (h) => 30 + h * 11, Y = (v) => 150 - (v - 0.45) * 220;
const curve = (d, c, dash) => `<path d="${smooth(d.map((v, h) => [X(h), Y(v)]))}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"${dash ? ' stroke-dasharray="6 4"' : ''}/>`;
const axes = `<path class="ax" d="M30,150H294M30,150V34"/>${[0, 6, 12, 18, 24].map((h) => `<text x="${X(h) - 8}" y="164">${h === 0 ? '12a' : h === 6 ? '6a' : h === 12 ? 'noon' : h === 18 ? '6p' : '12a'}</text>`).join('')}<text x="2" y="${Y(1) + 3}">peak</text>`;
const dot = (h, v, c, t, dx = 6, dy = -6) => `<circle cx="${X(h)}" cy="${Y(v)}" r="4" fill="${c}" stroke="var(--obj-edge)" stroke-width="1.5"/><text x="${X(h) + dx}" y="${Y(v) + dy}" style="font-size:8.5px;font-weight:700;fill:var(--ink)">${t}</text>`;

export default {
  id: 'loadcurve', title: 'The Ups and Downs of Load', icon: 'chart', time: 5, level: 'Beginner',
  tagline: 'Why winter demand has two humps and summer has one, and what the shape means for which plants run.',
  src: [src('How Energy Use Varies with the Seasons', 'three-priorities/keeping-the-lights-on/how-energy-use-varies.aspx')],
  stats: [{ id: 'when', label: 'When', icon: 'clock' }, { id: 'why', label: 'Driver', icon: 'thermo' }],
  legend: [['#5f9ccb', 'winter / spring'], ['#d0683a', 'summer / fall']],
  learn: [
    { t: 'Load is driven mostly by temperature and time of day', at: 0 }, { t: 'The 5 a.m. winter ramp', at: 1 },
    { t: 'The midday dip and the sun', at: 2 }, { t: 'The 5 p.m. winter spike', at: 3 }, { t: 'Summer’s single 5–6 p.m. peak', at: 4 },
  ],
  build(s) {
    s.floor(10, 10, 'grass');
    homes(s, 'home', 0.8, 6.6, { t: 'homes', icon: 'house' });
    building(s, 'off', 6.6, 6.8, { t: 'offices', icon: 'factory' }, { h: 2.0 });
    building(s, 'shop', 4.6, 7.4, null, { h: 1.1, color: 'teal' });
    s.card('w', 'WINTER DAY', axes + curve(WIN, '#5f9ccb') + dot(7, .96, '#5f9ccb', '~5 a.m. ramp', -6, -10), { w: 310, h: 176, from: 0, until: 1 });
    s.card('w2', 'WINTER DAY', axes + curve(WIN, '#5f9ccb') + dot(13, .79, '#e8a33a', 'midday dip (sunny)', -30, 18), { w: 310, h: 176, from: 2, until: 2 });
    s.card('w3', 'WINTER DAY', axes + curve(WIN, '#5f9ccb') + dot(18, 1, '#e5534b', '5 p.m. spike', -64, -4), { w: 310, h: 176, from: 3, until: 3 });
    s.card('s', 'SUMMER DAY VS WINTER DAY', axes + curve(WIN, '#5f9ccb', 1) + curve(SUM, '#d0683a') + dot(16.5, 1, '#e5534b', '5–6 p.m. peak', -76, -4), { w: 310, h: 176, from: 4, until: 4 });
  },
  steps: [
    {
      short: 'Load', tag: 'CONCEPT', title: 'Load follows people and weather',
      body: ['The amount of electricity being used is called load. Many things affect it, but mostly temperature and time of day.',
        'A load curve plots those ups and downs across a day. Its shape tells operators which plants to have ready, and when.'],
      focus: ['home', 'off', 'shop'], stats: { why: 'temperature + time of day' },
    },
    {
      short: 'Morning ramp', tag: 'CONCEPT', title: 'Winter mornings jump at 5 a.m.',
      body: ['In winter and spring, use starts climbing around 5 a.m. People get ready for work and school: heat up, hot water on, coffee maker on.',
        'Multiply that by 67 million people and the curve spikes quickly.'],
      focus: ['home'], stats: { when: '~5 a.m.', why: 'heating, hot water, routines' },
    },
    {
      short: 'Midday dip', tag: 'CONCEPT', title: 'The sun lends a hand',
      body: ['Between about 8 a.m. and 5 p.m. winter load usually declines as buildings warm up and outside temperatures rise.',
        'How far it drops depends on the sun. Sunny days heat buildings for free; cloudy days do not, so load stays higher.'],
      focus: ['off', 'shop'], stats: { when: '8 a.m.–5 p.m.', why: 'sunshine and warmer afternoons' },
    },
    {
      short: 'Evening spike', tag: 'CONCEPT', title: 'Everyone gets home at once',
      body: ['At 5 p.m. people come home and switch on lights and appliances, just as the sun sets and temperatures fall. Load spikes again.',
        'It falls off when people go to bed.'],
      callout: { k: 'know', t: 'Winter peaks are rising: on Jan. 22, 2025 PJM set its all-time winter peak record.' },
      focus: ['home'], stats: { when: '~5 p.m.', why: 'lights, appliances, dropping temps' },
    },
    {
      short: 'Summer', tag: 'CONCEPT', title: 'Summer: one long climb',
      body: ['In summer and fall, load rises gradually through the day as temperatures rise and air conditioners work harder. It peaks between 5 and 6 p.m. as people get home.',
        'Load then drops with the sun and the temperature. Summer usually holds the highest peak of the year.'],
      callout: { k: 'key', t: 'Steady overnight load is served by base-load plants; the climbs and spikes need fast-starting units. The next lesson shows how PJM schedules both.' },
      focus: ['home', 'off', 'shop'], stats: { when: '5–6 p.m.', why: 'air conditioning' },
    },
  ],
};
