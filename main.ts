// Famous Last Words: The Funniest Epitaph
// make.fun bounty entry — program/v1 (node22).
//
// Writes one original one-line tombstone epitaph (<= 150 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The line is a constant in this file:
// no network, no secrets, no files read from anywhere else.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir; // entry line is embedded below; no data files to resolve.

const EPITAPH =
  "I faked my death once for attention. This time I committed to the bit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EPITAPH, "utf8");
