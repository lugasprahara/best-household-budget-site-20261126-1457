// HomeLedger hand-in program (Node 22, standard library only).
//
// The site itself is the static book under app/ — plain files a browser
// opens at app/index.html, no build step, nothing fetched from the network.
// This program's one job is the hand-in: copy app/ and screenshots/ from
// beside this file into the output directory and write the dossier the
// judge reads, using the kit's vendored buildDossier so the bytes match
// what the scorer builds from the same files. The vendor file is the kit's
// copy and must stay unchanged, or the dossier will not match.
//
// In the grader the output directory is /output; locally it is whatever
// MAKEFUN_OUTPUT_DIR names:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(repoDir, 'screenshots');
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

// The caps below are the scorer's own: the dossier text is cut at 160 KiB,
// at most 4 screenshots of at most 256 KiB each, and app/ holds at most 993
// entries and 16 MiB. buildDossier refuses anything past them, which is
// what we want — a loud failure here beats a silent invalid entry there.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
