// DealRadar — hand-in program for black-friday-deal-finder-01.
//
// The entry is a static deal finder in app/ (plain HTML/CSS/JS modules, no
// build step, nothing loaded over the network). This program copies app/ and
// screenshots/ into the output directory and writes dossier.json with the
// kit's vendored library, byte for byte the way the scorer rebuilds it.
// vendor/makefun-frontend.ts is the kit's file, unchanged on purpose.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Build receipt: researched, written and screenshot in the maker's session
// on Nov 28, 2026; every deal in app/deals.js was price-checked that day.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoDir, 'screenshots'))) {
  cpSync(join(repoDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// The gate's own limits, passed to the dossier builder so an oversized entry
// fails here first instead of at the scorer.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
