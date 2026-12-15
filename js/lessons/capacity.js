import { bars, list } from './cards.js';
import { plant, building, control, src, fs } from './kit.js';

// From learn.pjm.com Capacity Market (RPM), Capacity Market FAQs and the FRR fact sheet.
// Auction prices: PJM Base Residual Auction RTO clearing prices ($/MW-day). VRR chart is a stylized shape.
const X = (mw) => 34 + mw * 2.5, Y = (p) => 150 - p * 0.25;
const vrr = `<path class="ax" d="M34,150H294M34,150V30"/>
  <path d="M${X(0)},${Y(440)}H${X(60)}L${X(80)},${Y(180)}L${X(100)},${Y(0)}" fill="none" stroke="#7c63d0" stroke-width="2.6"/>
  <path d="M${X(10)},${Y(20)}H${X(40)}V${Y(60)}H${X(62)}V${Y(130)}H${X(74)}V${Y(260)}H${X(90)}V${Y(420)}H${X(100)}" fill="none" stroke="#d0683a" stroke-width="2.2"/>
  <circle cx="${X(71.5)}" cy="${Y(285)}" r="4.5" fill="#a9d4ec" stroke="var(--obj-edge)" stroke-width="1.6"/>
  <text x="${X(62)}" y="${Y(440) + 12}" style="font-size:8.5px;font-weight:700;fill:#7c63d0">VRR demand curve</text><text x="${X(76)}" y="${Y(420) + 4}" style="font-size:8.5px;font-weight:700;fill:#d0683a">offers</text>
  <text x="${X(36)}" y="${Y(285) - 6}" style="font-size:8.5px;font-weight:700;fill:var(--ink)">clearing price</text><text x="240" y="164">MW →</text><text x="2" y="36">$/MW-day</text>`;

export default {
  id: 'capacity', title: 'The Capacity Market (RPM)', icon: 'gauge', time: 10, level: 'Intermediate',
  tagline: 'Paying resources today to be there three years from now: auctions, demand curves, locations and pay-for-performance.',
  src: [src('Capacity Market (RPM)', 'three-priorities/buying-and-selling-energy/capacity-markets.aspx'), src('Capacity Market FAQs', 'three-priorities/buying-and-selling-energy/capacity-markets/capacity-markets-faqs.aspx'), fs('Securing Resources Through the FRR', 'securing-resources-through-fixed-resource-requirement-fact-sheet')],
  stats: [{ id: 'what', label: 'Element', icon: 'gauge' }, { id: 'when', label: 'Timing', icon: 'clock' }],
  legend: [['#7c63d0', 'demand (VRR)'], ['#d0683a', 'supply offers']],
  learn: [
    { t: 'The obligation: demand plus a reserve', at: 0 }, { t: 'Base Residual Auction three years ahead', at: 1 }, { t: 'What can offer: gens, DR, EE, transmission', at: 2 },
    { t: 'ICAP vs UCAP', at: 3 }, { t: 'VRR curve, CONE and Net CONE', at: 4 }, { t: 'Locational pricing and LDAs', at: 5 },
    { t: 'Capacity Performance: pay for performance', at: 6 }, { t: 'Recent auction prices', at: 7 }, { t: 'The FRR alternative', at: 8 },
  ],
  build(s) {
    s.floor(10, 10, 'cream');
    control(s, 'pjm', 3.8, 3.8, { label: { t: 'Base Residual Auction', icon: 'chart' } });
    plant(s, 'gen', 0.4, 0.4, { t: 'new & existing generators', icon: 'factory' }, { color: 'orange' });
    building(s, 'dr', 3.0, 0.4, { t: 'demand response', icon: 'factory' }, { h: 1.3, color: 'teal' });
    building(s, 'ee', 5.4, 0.4, { t: 'energy efficiency', icon: 'bulb' }, { h: 1.0, color: 'green' });
    s.box('tx', 7.8, 0.6, 0, 1.4, 1.0, 0.5, 'steel', { label: { t: 'transmission upgrades', icon: 'tower' } });
    building(s, 'lse', 7.4, 7.0, { t: 'LSEs pay (RPM charge)', icon: 'house' }, { h: 1.4, color: 'violet' });
    building(s, 'frr', 0.6, 7.2, { t: 'FRR utility (opts out)', icon: 'landmark' }, { h: 1.4, color: 'grey', from: 8 });
    for (const [id, a] of [['o1', [1.2, 1.7]], ['o2', [3.6, 1.6]], ['o3', [6.0, 1.4]], ['o4', [8.4, 1.6]]]) s.flow(id, [[...a, 0.3], [4.7, 3.8, 0.3]], 'cash', { cls: 'slow rev' });
    s.flow('pay', [[7.6, 7.0, 0.3], [5.6, 5.2, 0.3]], 'cash');
    s.card('curve', 'HOW THE AUCTION CLEARS (STYLIZED)', vrr, { w: 310, h: 172, from: 4, until: 4 });
    s.card('ucap', 'ICAP VS UCAP', list([['Installed capacity (ICAP)', 'maximum the facility can generate'], ['Unforced capacity (UCAP)', 'ICAP minus expected unavailability'], ['Example', '100 MW ICAP, 8% outage rate ≈ 92 MW UCAP']], { gap: 32 }), { w: 300, h: 130, from: 3, until: 3 });
    s.card('px', 'BRA CLEARING PRICE, RTO ($/MW-DAY)', bars([{ label: '2024/25', value: 28.92, color: '#a6d38b' }, { label: '2025/26', value: 269.92, color: '#f6d77e' }, { label: '2026/27', value: 329.17, color: '#f1b3a3' }, { label: '2027/28', value: 333.44, color: '#e5534b' }], { w: 300, labelW: 62, max: 360, fmt: (v) => `$${v}`, note: '2026/27 and 2027/28 cleared at the price cap. Check pjm.com.' }), { w: 310, h: 150, from: 7, until: 7 });
  },
  steps: [
    {
      short: 'Obligation', tag: 'CONCEPT', title: 'Enough supply for future peaks',
      body: ['Each PJM member that serves consumers must secure enough resources to meet its customers’ demand plus a reserve, not just today but years ahead.',
        'It can use capacity it owns, capacity bought under contract, demand response, or capacity bought in PJM’s auctions. The capacity market is called the Reliability Pricing Model (RPM).'],
      callout: { k: 'key', t: 'Capacity is a commitment to deliver when needed, particularly in an emergency. It is paid in $/MW-day for being available, not per MWh produced.' },
      focus: ['lse', 'pjm'], flows: ['pay'], stats: { what: 'demand + reserve margin' },
    },
    {
      short: 'BRA', tag: 'METHOD', title: 'The Base Residual Auction',
      body: ['RPM is a series of auctions for each future delivery year (June to May). Most capacity is bought in the first, the Base Residual Auction (BRA), held about three years before delivery. Later incremental auctions adjust the totals.',
        'Three years gives new resources time to be built. The first RPM auction ran in 2007.'],
      focus: ['pjm'], flows: ['o1', 'o2', 'o3', 'o4'], stats: { what: 'Base Residual Auction', when: '~3 years ahead' },
    },
    {
      short: 'Who offers', tag: 'CONCEPT', title: 'Supply and demand-side resources',
      body: ['Offers can come from new and existing generators, upgrades to existing units, demand response, energy efficiency and transmission upgrades.',
        'Whoever clears commits to add that much supply, or cut that much demand, in the delivery year. Cleared generators must offer into the Energy Market that year and serve emergencies whenever called.'],
      focus: ['gen', 'dr', 'ee', 'tx'], flows: ['o1', 'o2', 'o3', 'o4'], stats: { what: 'gens · DR · EE · transmission' },
    },
    {
      short: 'ICAP/UCAP', tag: 'CONCEPT', title: 'Counting what is really available',
      body: ['Installed capacity (ICAP) is a facility’s maximum output. Unforced capacity (UCAP) discounts it for time the unit is expected to be unavailable, such as outages for repairs.',
        'Capacity is bought and sold in UCAP terms, so a plant that breaks down often sells less.'],
      callout: { k: 'know', t: 'Since the 2025/26 auction PJM rates every resource with effective load carrying capability (ELCC): how much each class actually helps in the riskiest hours.' },
      focus: ['gen'], stats: { what: 'UCAP / accredited MW' },
    },
    {
      short: 'VRR curve', tag: 'METHOD', title: 'A sloped demand curve',
      body: ['PJM does not buy a fixed quantity. The Variable Resource Requirement (VRR) curve is a downward-sloping demand curve: pay more when supply is short, less when it is plentiful. It is set for all of PJM and for each constrained area.',
        'Its anchor is Net CONE: the Cost of New Entry for a reference new plant, minus what that plant would earn in the energy and ancillary markets.'],
      focus: ['pjm'], stats: { what: 'VRR curve, Net CONE' },
    },
    {
      short: 'Locations', tag: 'CONCEPT', title: 'Prices differ where wires are tight',
      body: ['Capacity prices are locational. A Locational Deliverability Area (LDA) is a constrained part of PJM, judged by its ability to import power in an emergency. The FAQ counts 27 LDAs, identified through the RTEP each year.',
        'If an LDA cannot import enough, it clears separately at a higher price.'],
      focus: ['lse', 'pjm'], stats: { what: 'LDAs (27)' },
    },
    {
      short: 'Performance', tag: 'CONCEPT', title: 'Pay for performance',
      body: ['Under Capacity Performance, resources must deliver during system emergencies or owe significant non-performance payments; those that over-deliver receive them.',
        'PJM compares it to insurance: a small added cost buys consumers protection from outages and price spikes in extreme weather.'],
      focus: ['gen', 'dr'], stats: { what: 'Capacity Performance penalties' },
    },
    {
      short: 'Prices', tag: 'NUMBERS', title: 'Recent auctions',
      body: ['The RTO-wide clearing price jumped from $28.92/MW-day for 2024/25 to $269.92 for 2025/26, then to $329.17 for 2026/27 and $333.44 for 2027/28, both at a price cap agreed for those auctions.',
        'Drivers: fast load growth (data centers), retirements, tighter accreditation, and slow interconnection of new supply.'],
      callout: { k: 'warn', t: 'Capacity costs flow through to retail bills in many states. Verify the latest results on pjm.com.' },
      focus: ['pjm', 'lse'], flows: ['pay'], stats: { when: 'BRA results' },
    },
    {
      short: 'FRR', tag: 'TRADE-OFF', title: 'Opting out: the Fixed Resource Requirement',
      body: ['An investor-owned utility, electric cooperative or public power entity may elect the FRR alternative and meet its own capacity needs outside RPM, typically under traditional regulated rates. The election lasts at least five consecutive delivery years.',
        'It must prove each year that its plan covers projected demand plus a reserve, or pay an FRR Commitment Insufficiency Charge. FRR entities stay in PJM’s energy and ancillary markets, and their resources still face Capacity Performance rules.'],
      focus: ['frr', 'pjm'], stats: { what: 'FRR alternative', when: '≥ 5 delivery years' },
    },
  ],
};
