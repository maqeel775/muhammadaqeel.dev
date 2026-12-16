# Muhammad Aqeel

[Live portfolio](https://muhammadaqeel.dev/) built with Vue 3 and Vite.

## Development

Run `npm ci`, then `npm run dev`. Run `npm run build` for a static production build in `dist/` and `npm run preview` for a local check.

- `src/data.js` contains project links, highlights and profile content.
- `src/reports.js` computes weighted metrics from public counts in `src/metrics.json`. The public dashboards are separate from the private Power BI projects.
- `src/examples/` contains a standalone Solidity walkthrough using OpenZeppelin 5.2 and a Hardhat 2 regression test with ethers 6 and the Hardhat Chai matchers.
- `src/components/WorkSection.vue` opens projects using browser history state. Old fragment bookmarks are supported and immediately cleaned up. Keep the project IDs stable.
- Fonts are bundled locally. Vite copies the public images and the five role-specific CV files into the build.

## Analytics sources

- [Delivery performance](https://muhammadaqeel.dev/#logistics) uses the [USAID SCMS delivery history, September 2015 release](https://github.com/Tanzil-Ali-Rizvi/supply-chain-shipment-analyzer/tree/main/data/raw). Select shipments scheduled in 2014 and consolidate line items by ASN/DN. Exclude inconsistent date or mode records. Columns are shipments, on-time arrivals and late arrivals.
- [Support quality](https://muhammadaqeel.dev/#helpdesk) uses [Incident Management Process Enriched Event Log](https://doi.org/10.24432/C57S4H), Amaral, C., Fantinato, M., and Peres, S. (2018), UCI Machine Learning Repository, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Counts are aggregated by opening week and final priority for the 12 weeks starting 7 March 2016. Columns are tickets, tickets reopened at least once and tickets reassigned at least once.

Run `python3 tools/aggregate.py /path/to/scms.csv /path/to/incidents.zip` with the [original incident archive](https://archive.ics.uci.edu/static/public/498/incident+management+process+enriched+event+log.zip) and the shipment CSV. Keep raw records outside this repository. Run `node --test tests/reports.test.js` with Node 22 or newer to check totals and rates.

## Deployment

Serve the contents of `dist/` from the domain’s nginx web root. Back up the existing site first. Publish versioned assets before switching the HTML entry point and retain older assets for open tabs.
