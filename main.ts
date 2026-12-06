// Quantum One-Liner Sprint — a program that writes one funny line
// about Schrödinger's cat to entry.txt.
//
// The line is a single deterministic string: no randomness, no clock,
// no environment input, so every run writes identical bytes.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Schrödinger's cat didn't die — it unionized, and now it only works when unobserved.";

function main(): void {
  // The gate allows 1–280 characters; refuse to write an invalid line.
  if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
    throw new Error(`line is ${LINE.length} characters, must be 1-280`);
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");

  // Never remove the output directory itself; clear only its entries.
  mkdirSync(outDir, { recursive: true });
  for (const entry of readdirSync(outDir)) {
    rmSync(join(outDir, entry), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
