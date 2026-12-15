import { bars } from './cards.js';
import { sub, towers, plant, control, src, fs } from './kit.js';

// From learn.pjm.com Synchrophasors and the "Synchrophasor Technology Improves Grid Visibility" fact sheet (2026).
export default {
  id: 'pmu', title: 'Synchrophasors', icon: 'sparkle', time: 5, level: 'Intermediate', track: 'deep',
  tagline: 'Thirty GPS-timed snapshots a second: how phasor measurement units let operators see the grid move.',
  src: [src('Synchrophasors', 'energy-innovations/synchrophasors.aspx'), fs('Synchrophasor Technology Improves Grid Visibility', 'synchrophasor-technology')],
  stats: [{ id: 'rate', label: 'Sample rate', icon: 'clock' }, { id: 'count', label: 'Devices', icon: 'map' }],
  legend: [['#7c63d0', 'data'], ['#e8a33a', 'power']],
  learn: [{ t: 'What a synchrophasor is', at: 0 }, { t: 'PMU vs SCADA speed', at: 1 }, { t: 'GPS time-stamps', at: 2 }, { t: 'PJM’s program and requirements', at: 3 }, { t: 'What it is used for', at: 4 }],
  build(s) {
    s.floor(10, 10, 'grass');
    control(s, 'pjm', 3.8, 6.8, { label: { t: 'PJM wide-area view', icon: 'map' } });
    sub(s, 's1', 0.6, 0.8, { t: 'substation PMU', icon: 'gauge' });
    sub(s, 's2', 7.2, 0.8, { t: 'substation PMU', icon: 'gauge' });
    plant(s, 'gen', 0.6, 5.0, { t: 'new plant ≥ 100 MW: PMU required', icon: 'factory' }, { color: 'orange', from: 3 });
    towers(s, 'tx', [[3.0, 1.4], [5.4, 1.4]]);
    s.label('sat', 5.0, 3.6, 4.2, { t: 'GPS clock', icon: 'sparkle' }, { from: 2, until: 2 });
    s.flow('tx', [[2.0, 1.4, 0.4], [3.0, 1.4, 2.6], [5.4, 1.4, 2.6], [7.4, 1.4, 0.4]], 'hv');
    s.flow('d1', [[1.4, 2.0, 0.8], [4.2, 6.8, 0.8]], 'light', { cls: 'fast' }); s.flow('d2', [[7.8, 2.0, 0.8], [5.4, 6.8, 0.8]], 'light', { cls: 'fast' });
    s.flow('d3', [[2.0, 5.8, 0.8], [3.8, 7.2, 0.8]], 'light', { cls: 'fast', from: 3 });
    s.card('rate', 'MEASUREMENTS PER SECOND', bars([{ label: 'SCADA (every 2–10 s)', value: 0.5, color: '#e4e0d8' }, { label: 'PMU', value: 30, color: '#cfc0e8' }], { w: 300, labelW: 128, max: 32, fmt: (v) => (v < 1 ? '0.1–0.5' : String(v)) }), { w: 310, h: 96, from: 1, until: 1 });
  },
  steps: [
    {
      short: 'What', tag: 'CONCEPT', title: 'A precise snapshot of the wave',
      body: ['A synchrophasor is a measurement of the electrical wave at one point: voltage, current, frequency and phase angle. Phasor measurement units (PMUs) collect them across the transmission system.',
        'They reveal small differences between places that slower systems miss.'],
      focus: ['s1', 's2'], flows: ['tx', 'd1', 'd2'], stats: { rate: '30 per second' },
    },
    {
      short: 'Speed', tag: 'NUMBERS', title: 'Thirty times a second',
      body: ['PJM monitors and controls the grid with SCADA, which typically measures every 2 to 10 seconds. PMUs usually record 30 times per second, at higher resolution.',
        'That gives operators a much clearer picture of fast events and earlier warning of instability.'],
      focus: ['s1', 's2', 'pjm'], flows: ['d1', 'd2'], stats: { rate: 'PMU 30/s vs SCADA every 2–10 s' },
    },
    {
      short: 'GPS', tag: 'METHOD', title: 'Synchronized by satellite',
      body: ['Each measurement is time-stamped using GPS satellite clocks, so data from different places and utilities lines up exactly and can be combined into one wide-area view.'],
      focus: ['s1', 's2', 'sat'], flows: ['d1', 'd2'], stats: { rate: 'GPS-aligned' },
    },
    {
      short: 'Program', tag: 'NUMBERS', title: 'From a stimulus grant to a requirement',
      body: ['PJM launched its program in 2011 with a $14 million U.S. Department of Energy grant. As of 2026, members stream data from about 719 devices in 488 substations.',
        'New generators of 100 MW or more must install a PMU and stream its data to PJM, and since 2020 RTEP includes PMU placement requirements.'],
      callout: { k: 'know', t: 'PJM’s Learning Center page lists different totals (966 PMUs counting external companies). Counts change as devices are added.' },
      focus: ['gen', 'pjm'], flows: ['d1', 'd2', 'd3'], stats: { count: '~719 devices, 488 substations' },
    },
    {
      short: 'Uses', tag: 'CONCEPT', title: 'Better models, faster answers',
      body: ['PMU data supports wide-area monitoring, analysis of disturbances, integrating variable renewables, congestion management and automated controls.',
        'A key use is model validation: checking that the computer models behind planning, operations and markets match how the real grid behaves.'],
      focus: ['pjm'], flows: ['d1', 'd2', 'd3'], stats: { rate: 'monitoring + model validation' },
    },
  ],
};
