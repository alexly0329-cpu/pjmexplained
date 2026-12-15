// "Clear the market": an interactive supply stack. Not a step lesson: it mounts its own controls.
// Representative numbers, not actual PJM data: one hour, one price for the whole region, no congestion or losses.
// Block costs are $/MWh; gas units scale with the gas price through a heat rate (MMBtu/MWh).

const BLOCKS = (gas, wind) => [
  ['Wind + solar', wind, () => 0, '#a9d6c9'],
  ['Nuclear', 32000, () => 8, '#cfc0e8'],
  ['Hydro + other', 6000, () => 12, '#9fcdf0'],
  ['Coal', 30000, () => 32, '#b9a48d'],
  ['Gas combined cycle', 55000, (g) => 7 * g + 3, '#f7a35c'],
  ['Gas combustion turbine', 22000, (g) => 10.5 * g + 5, '#f0c08f'],
  ['Oil + old peakers', 8000, () => 180, '#e5534b'],
].map(([name, mw, cost, color]) => ({ name, mw, cost: cost(gas), color }));
const SCARCITY = 1000;                                                    // $/MWh when supply runs out (shortage pricing stand-in)

export function clear(load, gas, wind) {
  const stack = BLOCKS(gas, wind).sort((a, b) => a.cost - b.cost);
  let left = load, marginal = null;
  for (const b of stack) { b.used = Math.max(0, Math.min(b.mw, left)); left -= b.used; if (b.used > 0) marginal = b; }
  const cap = stack.reduce((a, b) => a + b.mw, 0);
  return { stack, price: left > 0 ? SCARCITY : marginal.cost, marginal: left > 0 ? null : marginal, short: Math.max(0, left), cap, headroom: (cap - load) / load };
}
// Self-check: more load or dearer gas never lowers the price.
console.assert(clear(100000, 3, 15000).price <= clear(150000, 3, 15000).price && clear(130000, 3, 15000).price <= clear(130000, 8, 15000).price, 'calc: price not monotonic');

const DAYS = { mild: ['Mild spring day', 100000], warm: ['Warm summer day', 125000], heat: ['Heat wave', 150000], cold: ['Polar vortex', 145000] };
const W = 700, H = 300, X0 = 50, X1 = 690, Y0 = 20, Y1 = 262, XMAX = 180000, YMAX = 200;
const xs = (mw) => X0 + (mw / XMAX) * (X1 - X0), ys = (p) => Y1 - (Math.min(p, YMAX) / YMAX) * (Y1 - Y0);

function chart(r, load) {
  let x = 0, out = '';
  for (const b of r.stack) {
    const y = ys(b.cost), x0 = xs(x), x1 = xs(x + b.mw);
    out += `<rect x="${x0.toFixed(1)}" y="${y.toFixed(1)}" width="${(x1 - x0).toFixed(1)}" height="${(Y1 - y + 0.5).toFixed(1)}" fill="${b.color}" stroke="#2b2722" stroke-width=".8" opacity="${b.used ? 1 : 0.35}"/>`;
    x += b.mw;
  }
  const ticks = [0, 50, 100, 150, 200].map((v) => `<path d="M${X0},${ys(v)}H${X1}" stroke="var(--line)"/><text x="${X0 - 6}" y="${ys(v) + 3}" text-anchor="end">$${v}${v === 200 ? '+' : ''}</text>`).join('');
  const xl = [0, 50000, 100000, 150000].map((v) => `<text x="${xs(v)}" y="${Y1 + 16}" text-anchor="middle">${v / 1000}k</text>`).join('');
  const dl = `<path d="M${xs(load)},${Y0}V${Y1}" stroke="var(--ink)" stroke-width="2.6"/><text x="${xs(load) + 5}" y="${Y0 + 10}" style="fill:var(--ink);font-weight:700">load ${(load / 1000).toFixed(0)}k MW</text>`;
  const pl = `<path d="M${X0},${ys(r.price)}H${X1}" stroke="#e5534b" stroke-width="2" stroke-dasharray="6 4"/><text x="${X1 - 4}" y="${ys(r.price) - 5}" text-anchor="end" style="fill:#e5534b;font-weight:700">price $${r.price.toFixed(0)}/MWh</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="sbx-chart" role="img" aria-label="Supply stack and clearing price"><g style="font:10px var(--mono);fill:var(--muted)">${ticks}${xl}<text x="${X1}" y="${Y1 + 30}" text-anchor="end">MW of supply, cheapest first</text></g>${out}${dl}${pl}</svg>`;
}

export default {
  id: 'calc', title: 'Clear the Market', icon: 'chart', time: 10, level: 'All levels', sandbox: true,
  tagline: 'Move gas prices, weather and wind, and watch PJM-style economic dispatch pick the marginal unit and set the price. Representative numbers, not actual data.',
  mount(main, side) {
    const st = { load: 125000, gas: 3.5, wind: 15000 };
    const SL = [['load', 'System load (MW)', 90000, 165000, 1000, (v) => `${(v / 1000).toFixed(0)}k`], ['gas', 'Gas price ($/MMBtu)', 1.5, 15, 0.5, (v) => `$${v.toFixed(1)}`], ['wind', 'Wind + solar now (MW)', 0, 30000, 1000, (v) => `${(v / 1000).toFixed(0)}k`]];
    main.innerHTML = `<div class="sbx-weather" id="cw"></div><div id="cc"></div><div class="sbx-legend" id="cl"></div><div class="sbx-sliders" id="cs"></div>`;
    side.innerHTML = `<div class="card step"><div class="step-top"><span>RESULT</span><span class="tag" id="cv">—</span></div><h2 id="ch">One hour, one price</h2><div class="sbx-stats" id="cst"></div><p class="sbx-note" id="cn"></p></div>
      <div class="card learn"><h3>How it works</h3><p class="sbx-note">PJM dispatches the cheapest offers first until supply meets load. The last unit needed, the marginal unit, sets the price everyone is paid. Gas units’ costs follow the gas price (combined cycle about 7 MMBtu/MWh, combustion turbine about 10.5). Real LMPs also add congestion and losses by location. Capacities and costs here are representative of PJM’s mix, not actual offers; $1,000/MWh stands in for shortage pricing.</p></div>`;
    $('#cw').innerHTML = Object.entries(DAYS).map(([k, [n]]) => `<button class="sbx-chip" data-d="${k}">${n}</button>`).join('');
    $('#cs').innerHTML = SL.map(([k, n, min, max, step]) => `<label class="sbx-row"><span>${n}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${st[k]}" data-k="${k}" aria-label="${n}"><output id="o-${k}"></output></label>`).join('');
    function update() {
      const r = clear(st.load, st.gas, st.wind);
      $('#cc').innerHTML = chart(r, st.load);
      $('#cl').innerHTML = r.stack.map((b) => `<span><i style="background:${b.color}"></i>${b.name} $${b.cost.toFixed(0)}</span>`).join('');
      SL.forEach(([k, , , , , fmt]) => { $(`[data-k=${k}]`).value = st[k]; $(`#o-${k}`).textContent = fmt(st[k]); });
      document.querySelectorAll('[data-d]').forEach((b) => b.classList.toggle('on', DAYS[b.dataset.d][1] === st.load));
      $('#cv').textContent = r.short ? 'SHORTAGE' : r.headroom < 0.1 ? 'TIGHT' : 'NORMAL'; $('#cv').className = 'tag ' + (r.short ? 'PROBLEM' : r.headroom < 0.1 ? 'TRADE-OFF' : 'METHOD');
      const bill = r.price * st.load;
      $('#cst').innerHTML = [['Clearing price', `$${r.price.toFixed(0)}`, 'per MWh'], ['Marginal unit', r.marginal ? r.marginal.name.split(' ')[0] + (r.marginal.name.includes('turbine') ? ' CT' : r.marginal.name.includes('combined') ? ' CC' : '') : 'none left', r.marginal ? 'sets the price' : `${(r.short / 1000).toFixed(1)}k MW short`], ['Headroom', `${Math.round(r.headroom * 100)}%`, 'spare supply'], ['Hour’s energy cost', `$${(bill / 1e6).toFixed(1)}M`, 'price × load']].map(([a, b, c]) => `<div><small>${a}</small><b>${b}</b><em>${c}</em></div>`).join('');
      $('#cn').textContent = r.short ? 'Supply ran out: demand response and emergency procedures would kick in, and shortage pricing sends prices soaring.' : r.marginal.name.startsWith('Gas') ? 'Gas sets the price. Move the gas slider: every unit, even wind and nuclear, is paid the new price. This is why gas prices drive PJM power prices.' : `${r.marginal.name} sets the price this hour. With cheap gas, gas plants can undercut coal and move it to the margin; raise the gas price or the load and watch the order and the price change.`;
    }
    main.addEventListener('input', (e) => { const k = e.target.dataset?.k; if (k) { st[k] = +e.target.value; update(); } });
    document.getElementById('page').onclick = (e) => { const d = e.target.closest('[data-d]'); if (d) { st.load = DAYS[d.dataset.d][1]; update(); } };
    update();
  },
};
const $ = (s) => document.querySelector(s);
