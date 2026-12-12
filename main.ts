// It Works on My Machine: One Line Excuse
// Slug: u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
// Gate: /output/entry.txt UTF-8, 1-200 characters, single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: 157 characters (gate: 1-200)
const line =
  "Because the login only works for user_id=1, which is me, hard-coded back in March — production just met its second-ever user, our CEO, live in the 9:00 demo.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
