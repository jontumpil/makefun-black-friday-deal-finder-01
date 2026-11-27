# DealRadar — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/jontumpil/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/jontumpil/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![License](https://img.shields.io/github/license/jontumpil/makefun-black-friday-deal-finder-01)](https://github.com/jontumpil/makefun-black-friday-deal-finder-01/blob/main/LICENSE)
[![Last commit](https://img.shields.io/github/last-commit/jontumpil/makefun-black-friday-deal-finder-01)](https://github.com/jontumpil/makefun-black-friday-deal-finder-01/commits/main)

A static Black Friday / Cyber Monday 2026 deal finder: 40 deals, each found and price-checked by hand on Nov 28, 2026, each carrying its store, sale price, usual price, computed discount, check stamp, the source the price was read in, and an honest verdict (lowest ever / strong / fair / weak) with the evidence behind it.

## Features

- Search across products, stores and categories
- Filters: category chips, store, minimum discount, verdict
- Sorting: DealRadar score, biggest % off, biggest $ saving, lowest price
- A detail page per deal with the "is it really a deal?" reasoning and cross-store comparisons
- Fully static: plain files under `app/`, no build step, no network loads; deals are data in `app/deals.js`

## Run it

Serve `app/` with any static file server, e.g. `python3 -m http.server -d app 8080`, then open http://localhost:8080.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `buildDossier` library:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](https://github.com/jontumpil/makefun-black-friday-deal-finder-01/blob/main/LICENSE).
