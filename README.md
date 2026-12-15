# PJM / EXPLAINED

An interactive guide to PJM Interconnection for people new to the power industry. It walks through every topic in the [PJM Learning Center](https://learn.pjm.com/) as short, step-through isometric lessons. It is built on the same engine as [gridexplained](https://github.com/alexly0329-cpu/gridexplained). There is no build step and no dependencies.

Live at https://pjmexplained.pages.dev.

This is an independent study project. It is not affiliated with or endorsed by PJM. Each lesson links to the PJM pages and fact sheets it draws on, and those remain the authority.

## Run

```bash
python3 -m http.server 8765   # any static server works (ES modules need http, not file://)
# open http://localhost:8765/#/grid/1
```

Keys: `←` `→` step · `Space` play / pause · `R` replay step · `⌘K` search.

## Lessons

43 lessons in eight groups follow the Learning Center's own structure:

| Group | Lessons |
|---|---|
| 01 Electricity basics | grid, sources, wires, market, pooling, dashboard |
| 02 Who is PJM? | pjm, history, money |
| 03 PJM structure | members, governance, voting, ferc, compliance, orgs |
| 04 Keeping the lights on | balance, loadcurve, scheduling, congestion, seasons, gas, emergency, security |
| 05 Buying & selling energy | markets, energy, lmp, ftr, capacity, ancillary, dr, uplift, settle |
| 06 Planning for the future | forecast, rtep, queue, retire |
| 07 Energy innovations | storage, der, evs, pmu, future |
| 08 Tools & reference | calc (an interactive supply stack), glossary |

Lessons marked `track: 'deep'` are more technical. The menu filter can hide them.

## Layout

| File | Job |
|---|---|
| `index.html` | Shell |
| `css/app.css`, `css/scene.css` | Layout, palette (light and dark), scene and flow animation |
| `js/iso.js` | Isometric SVG toolkit and icon sprite |
| `js/main.js` | Menu, search, hash router (`#/lesson` or `#/lesson/step`), stepper, stats, theme |
| `js/lessons/*.js` | One file per lesson: `build(s)` draws the scene and `steps[]` drives it |
| `js/lessons/kit.js` | Shared scene pieces (plants, towers, homes, control room) and the source-link helpers `src()` and `fs()` |
| `js/lessons/cards.js`, `common.js` | Chart-card builders and drawing helpers |

## Add a lesson

1. Copy a file in `js/lessons/` and change `id` (lowercase letters only), `title`, `src`, `stats`, `build` and `steps`.
2. Import it in `js/main.js` and add it to a group.

Each step can set `focus` (ids kept in colour), `flows` (animated flow ids), `stats`, `vars` and `callout`. Scene items take `from` and `until` step indexes to appear and disappear.

## Accuracy

Figures come from the Learning Center pages and fact sheets as published in 2026. Examples marked illustrative, and the calculator, use representative numbers rather than actual PJM data. Auction prices, forecasts and device counts change every year, so check pjm.com for current values.

## Deploy

The site is static. On Cloudflare Pages, connect this repository with no build command and `/` as the output directory, or upload it with `npx wrangler pages deploy . --project-name pjmexplained`.
