import { bars, list } from './cards.js';
import { building, homes, control, src, fs } from './kit.js';

// From learn.pjm.com Load Forecasting (2026 Long-Term Load Forecast) and the "Load Forecasting Supports Reliability and Efficiency" fact sheet.
export default {
  id: 'forecast', title: 'Load Forecasting', icon: 'chart', time: 9, level: 'Intermediate',
  tagline: 'Predicting demand from five minutes to twenty years out, and why data centers rewrote the forecast.',
  src: [src('Load Forecasting', 'three-priorities/planning-for-the-future/load-forecasting.aspx'), fs('Load Forecasting Supports Reliability and Efficiency', 'load-forecasting-supports-reliability-and-efficiency')],
  stats: [{ id: 'hz', label: 'Horizon', icon: 'clock' }, { id: 'peak', label: 'Summer peak', icon: 'gauge' }, { id: 'use', label: 'Used for', icon: 'doc' }],
  legend: [['#e8a33a', 'demand'], ['#7c63d0', 'data centers']],
  learn: [
    { t: 'Why forecasts matter: too high vs too low', at: 0 }, { t: 'Short-term: hourly and five-minute forecasts', at: 1 },
    { t: 'The key inputs', at: 2 }, { t: 'Long-term: the 20-year report', at: 3 }, { t: 'How the model is built', at: 4 },
    { t: 'The new era: 3.6% a year growth', at: 5 }, { t: 'Data centers and winter peaks', at: 6 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'pjm', 3.8, 3.8, { label: { t: 'PJM forecasters', icon: 'chart' } });
    building(s, 'dc', 0.4, 0.4, { t: 'data centers', icon: 'layers' }, { w: 2.2, d: 1.6, h: 1.6, color: 'violet' });
    building(s, 'fac', 7.4, 0.6, { t: 'factories', icon: 'factory' }, { h: 1.4, color: 'orange' });
    homes(s, 'home', 0.6, 7.2, { t: 'homes: heat pumps, EVs, rooftop solar', icon: 'house' });
    s.cyl('wx', 8.2, 7.6, 0, 0.35, 1.4, 'white', { label: { t: '~30 weather stations', icon: 'thermo' } });
    for (const [id, a] of [['i1', [1.6, 2.0]], ['i2', [8.0, 2.0]], ['i3', [1.4, 7.2]], ['i4', [8.2, 7.6]]]) s.flow(id, [[...a, 0.4], [4.7, 4.6, 0.4]], 'electric', { cls: 'slow' });
    s.card('terms', 'SHORT-TERM PRODUCTS', list([['Hourly forecast', '7 days ahead; members plan DA/RT bids'], ['Five-minute forecast', '6 hours ahead; feeds SCED dispatch'], ['Accuracy target', 'within about ±3% for the week'], ['Machine learning', 'one of PJM’s first AI uses']], { gap: 32 }), { w: 300, h: 150, from: 1, until: 1 });
    s.card('inputs', 'WHAT GOES IN', list([['Day of week', 'weekday vs weekend, holidays'], ['Weather', 'temperature, humidity, cloud, wind'], ['Economy', 'commercial and industrial activity'], ['End uses', 'AC, heat pumps, lighting, appliances'], ['Behind the meter', 'rooftop solar, batteries subtracted'], ['New loads', 'data centers, EVs, electrification']], { gap: 24 }), { w: 300, h: 170, from: 2, until: 2 });
    s.card('grow', 'SUMMER PEAK, 2026 FORECAST (MW)', bars([{ label: 'today', value: 154000, color: '#f6d77e' }, { label: '2036', value: 222000, color: '#f0c08f' }, { label: '2046', value: 253000, color: '#e5534b' }], { w: 300, labelW: 52, max: 260000, fmt: (v) => v.toLocaleString('en-US') + '+', note: '3.6%/yr average growth over 10 years (vs ~0.3% in 2021)' }), { w: 310, h: 124, from: 5, until: 5 });
    s.card('dcs', 'NEW PEAK DEMAND, 2024–2030 (MW)', bars([{ label: 'data centers', value: 30000, color: '#cfc0e8' }, { label: 'everything else', value: 2000, color: '#e4e0d8' }], { w: 300, labelW: 100, max: 32000, fmt: (v) => '~' + v.toLocaleString('en-US'), note: 'PJM Board estimate: >90% of ~32,000 MW is data centers' }), { w: 310, h: 108, from: 6, until: 6 });
  },
  steps: [
    {
      short: 'Why', tag: 'CONCEPT', title: 'Guessing tomorrow’s demand, carefully',
      body: ['Load forecasting predicts how much electricity consumers will use. PJM uses it to run the grid and plan upgrades; members use it to bid in markets and to decide what to build.',
        'Too high, and the region pays for power plants on standby it did not need. Too low, and the grid may lack reserves in an emergency.'],
      focus: ['pjm'], flows: ['i1', 'i2', 'i3', 'i4'], stats: { use: 'operations, markets, planning' },
    },
    {
      short: 'Short-term', tag: 'METHOD', title: 'This week, hour by hour',
      body: ['The hourly forecast looks seven days ahead; members use it to plan Day-Ahead and Real-Time bids. The five-minute forecast looks six hours ahead and feeds Security Constrained Economic Dispatch, the tool that picks the cheapest mix of plants within grid limits.',
        'PJM aims to stay within about 3% of actual use for the week, and applies machine learning to these forecasts.'],
      focus: ['pjm', 'wx'], flows: ['i4'], stats: { hz: '5 min to 7 days', use: 'dispatch, bidding' },
    },
    {
      short: 'Inputs', tag: 'CONCEPT', title: 'What drives demand',
      body: ['Weekdays use more than weekends and holidays. Weather matters most in the short term; PJM draws on about 30 weather stations. Long-term forecasts add the economy and trends in equipment like heat pumps and appliances.',
        'Rooftop solar and customer batteries reduce what the grid supplies, so PJM estimates them and subtracts them to get net load.'],
      focus: ['wx', 'home', 'fac', 'dc'], flows: ['i1', 'i2', 'i3', 'i4'], stats: { use: 'net load = gross − behind-the-meter' },
    },
    {
      short: 'Long-term', tag: 'METHOD', title: 'The annual 20-year report',
      body: ['Each January PJM publishes a 20-year forecast of peak and energy use, load management, distributed solar, storage and EVs, for each zone, each locational deliverability area and PJM as a whole.',
        'It feeds two things: the capacity market (how much to buy three years out) and transmission planning (RTEP), which looks up to 20 years ahead as FERC Order 1920 requires.'],
      focus: ['pjm'], stats: { hz: '20 years', use: 'capacity market, RTEP' },
    },
    {
      short: 'The model', tag: 'METHOD', title: '24 models per zone, 30+ years of weather',
      body: ['The long-term model uses 24 separate equations, one per hour of the day, for each of PJM’s 19 zones, built on historical load, weather and outside projections of economic and end-use trends.',
        'Running it across 30+ years of historical weather gives a median forecast plus high and low bands. Published peaks are gross; demand response, rooftop solar and storage are then subtracted to get net demand.'],
      focus: ['pjm', 'wx'], flows: ['i4'], stats: { use: 'median + weather bands' },
    },
    {
      short: 'New era', tag: 'NUMBERS', title: 'From flat to fast growth',
      body: ['For much of the past decade forecasts declined, thanks to efficient appliances and rooftop solar. That trend has reversed.',
        'The 2026 forecast projects summer peak growth averaging 3.6% a year for 10 years, compared with about 0.3% in 2021: from about 154,000 MW today to over 222,000 MW by 2036 and over 253,000 MW by 2046.'],
      callout: { k: 'warn', t: 'That is nearly 100,000 MW of new peak demand in 20 years. NERC names demand growth and the pace of new resources as PJM’s top reliability challenges.' },
      focus: ['pjm', 'dc'], flows: ['i1'], stats: { hz: '2026 LTLF', peak: '154k → 222k → 253k MW' },
    },
    {
      short: 'Data centers', tag: 'PROBLEM', title: 'Data centers and colder winters',
      body: ['Of about 32,000 MW of added peak demand expected from 2024 to 2030, roughly 30,000 MW comes from data centers. PJM now requires credible construction timelines and financial commitments before their load enters the forecast.',
        'Electrification is also pushing winter demand up: PJM set an all-time winter peak on Jan. 22, 2025, and has raised reserve requirements partly for winter risk.'],
      focus: ['dc', 'home'], flows: ['i1', 'i3'], stats: { peak: 'winter record Jan 22, 2025' },
    },
  ],
};
