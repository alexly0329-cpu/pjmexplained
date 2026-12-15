// Searchable glossary of the terms used across the site. Each entry links to the lesson that explains it.
// Not a step lesson: it mounts its own search box. Definitions are condensed from the PJM Learning Center pages cited in each lesson.

const T = [
  ['ACE (Area Control Error)', 'The gap between scheduled and actual generation, adjusted for frequency. Regulation keeps it within bounds.', 'ancillary'],
  ['Ancillary services', 'Regulation, reserves and black start: services that keep the grid balanced at 60 Hz.', 'ancillary'],
  ['ARR (Auction Revenue Right)', 'A yearly allocation to firm transmission customers of a share of Annual FTR Auction revenue; can be converted to an FTR.', 'ftr'],
  ['Balancing Authority', 'The NERC role that matches supply and demand in an area in real time. PJM holds it for its region.', 'compliance'],
  ['Base Residual Auction (BRA)', 'The main capacity auction, held about three years before the delivery year.', 'capacity'],
  ['Black start', 'Generators that can restart without outside power to restore a dark grid. Paid under Tariff Schedule 6A, not a market.', 'ancillary'],
  ['Board of Managers', 'PJM’s independent board; no member may serve on it.', 'governance'],
  ['Bulk electric system', 'High-voltage transmission and the large generators connected to it.', 'wires'],
  ['Capacity', 'A commitment to be available to produce (or cut use) when needed, especially in emergencies. Paid per MW-day.', 'capacity'],
  ['Capacity Performance', 'Pay-for-performance rules: committed resources that fail to deliver in emergencies pay penalties.', 'capacity'],
  ['CONE / Net CONE', 'Cost of New Entry for a reference new plant; Net CONE subtracts its expected energy and ancillary earnings. Anchors the VRR curve.', 'capacity'],
  ['Congestion', 'When transmission limits stop the cheapest power reaching load, forcing costlier local units on and raising LMPs there.', 'congestion'],
  ['Contingency analysis', '“What-if” studies of losing a line or plant, so operators can pre-position the grid to survive it.', 'balance'],
  ['CSP (Curtailment Service Provider)', 'A PJM member that aggregates customers’ demand response and offers it into PJM markets.', 'dr'],
  ['Day-Ahead Market', 'A forward market setting hourly LMPs for the next day from offers, bids and trades.', 'energy'],
  ['Demand response (DR)', 'Customers paid to reduce use when prices are high or the grid is stressed.', 'dr'],
  ['DER (Distributed Energy Resource)', 'Small generation or storage on the distribution system, mostly behind the meter.', 'der'],
  ['Distribution', 'Lower-voltage lines from substations to homes and businesses, run by local utilities.', 'wires'],
  ['Economic dispatch', 'Running the least expensive resources first to meet demand.', 'market'],
  ['ELCC', 'Effective load carrying capability: how much a resource class actually helps in the riskiest hours. Used to accredit capacity.', 'capacity'],
  ['FERC', 'Federal Energy Regulatory Commission. Regulates PJM’s tariff, rates and markets.', 'ferc'],
  ['FRR (Fixed Resource Requirement)', 'An option for a utility to meet its capacity need outside RPM for at least five delivery years.', 'capacity'],
  ['FTR (Financial Transmission Right)', 'A financial contract paying the day-ahead congestion price difference between two points; a congestion hedge.', 'ftr'],
  ['GATS', 'Generation Attribute Tracking System: one certificate per MWh for tracking renewable credits and emissions.', 'future'],
  ['ICAP / UCAP', 'Installed capacity (maximum output) vs unforced capacity (after expected outages).', 'capacity'],
  ['Interconnection queue / Cycle', 'The process new generators go through to connect; since 2023, studied in “first-ready” clusters.', 'queue'],
  ['ISO / RTO', 'Independent System Operator / Regional Transmission Organization: an independent grid and market operator. PJM is an RTO.', 'orgs'],
  ['LDA (Locational Deliverability Area)', 'A constrained sub-region that can clear at its own capacity price.', 'capacity'],
  ['LMP (Locational Marginal Price)', 'The price of power at a location: energy + congestion + losses. Every 5 minutes in real time.', 'lmp'],
  ['Load', 'Electricity demand; also a customer who uses it.', 'loadcurve'],
  ['LSE (Load Serving Entity)', 'A utility or supplier that buys wholesale power for end customers.', 'members'],
  ['Marginal unit', 'The last, most expensive unit needed to meet demand; its cost sets the price.', 'calc'],
  ['Members Committee', 'Top stakeholder committee; votes by sector with a 2/3 sector-weighted threshold.', 'voting'],
  ['Microgrid', 'A local cluster of energy assets and loads that can island from the main grid.', 'der'],
  ['NERC', 'North American Electric Reliability Corporation: sets and enforces mandatory reliability standards.', 'compliance'],
  ['Operating Agreement / OATT', 'PJM’s governing documents: the Operating Agreement sets governance and markets; the Open Access Transmission Tariff sets transmission service and rates.', 'governance'],
  ['Peak load', 'The highest demand in a period, usually hot summer afternoons; winter peaks are rising.', 'loadcurve'],
  ['PMU / synchrophasor', 'A device taking GPS-timed grid measurements 30 times a second.', 'pmu'],
  ['PRD (Price Responsive Demand)', 'Predictable demand reduction from customers on dynamic retail rates; lowers the capacity obligation.', 'dr'],
  ['Real-Time Market', 'Spot market with LMPs every five minutes; settles deviations from day-ahead.', 'energy'],
  ['Regulation (Reg A / Reg D)', 'Resources following an automated signal to fix second-to-second imbalances; Reg A slow, Reg D fast.', 'ancillary'],
  ['Reserves', 'Capacity that can respond within 10 or 30 minutes after a large unit trips.', 'ancillary'],
  ['Retirement / deactivation', 'An owner closing a plant; needs two quarters’ notice to PJM for a reliability study.', 'retire'],
  ['RPM (Reliability Pricing Model)', 'PJM’s capacity market.', 'capacity'],
  ['RTEP', 'Regional Transmission Expansion Plan: PJM’s annual 15-year transmission plan.', 'rtep'],
  ['SCED', 'Security Constrained Economic Dispatch: picks the cheapest mix within grid limits every five minutes.', 'forecast'],
  ['Sector', 'One of five member groups that vote in committees: generation owners, other suppliers, transmission owners, electric distributors, end-use customers.', 'members'],
  ['Shortage pricing', 'Higher prices when reserves fall short, signalling scarcity.', 'ancillary'],
  ['State Agreement Approach', 'A path for states to sponsor policy-driven transmission projects through RTEP.', 'rtep'],
  ['TEAC', 'Transmission Expansion Advisory Committee: public forum where RTEP needs and projects are reviewed.', 'rtep'],
  ['Transmission', 'High-voltage lines that move power long distances in bulk.', 'wires'],
  ['Transmission owner (TO)', 'A utility that owns and maintains transmission; PJM directs its operation and plans it.', 'pjm'],
  ['Uplift', 'Out-of-market payments that make resources whole for following PJM instructions.', 'uplift'],
  ['V2G (vehicle-to-grid)', 'EVs discharging to the grid or following grid signals.', 'evs'],
  ['VPP (virtual power plant)', 'Aggregated DER acting as one resource.', 'der'],
  ['VRR curve', 'Variable Resource Requirement: the sloped demand curve in the capacity auction.', 'capacity'],
];

export default {
  id: 'glossary', title: 'Glossary', icon: 'doc', time: 5, level: 'All levels', sandbox: true,
  tagline: 'Every acronym and term on this site in one searchable list, each linked to the lesson that explains it.',
  mount(main, side) {
    main.innerHTML = `<input id="gq" class="gl-q" type="search" placeholder="Search ${T.length} terms…" aria-label="Search the glossary"><dl class="gl" id="gl"></dl>`;
    side.innerHTML = `<div class="card learn"><h3>How to use it</h3><p class="sbx-note">Type to filter by term or definition. Each entry links to the lesson where it is explained. The official PJM glossary lives on pjm.com.</p></div>`;
    const render = (q) => {
      const s = q.trim().toLowerCase(), rows = T.filter(([t, d]) => !s || (t + ' ' + d).toLowerCase().includes(s));
      document.getElementById('gl').innerHTML = rows.length ? rows.map(([t, d, id]) => `<dt>${t}</dt><dd>${d} <a href="#/${id}">Lesson →</a></dd>`).join('') : '<dd>No matches.</dd>';
    };
    document.getElementById('gq').addEventListener('input', (e) => render(e.target.value));
    render('');
  },
};
