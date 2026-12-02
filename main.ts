// The Microwave's Best Excuse — make.fun entry.
// A tiny program that writes the microwave's one-line excuse to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
//
// The excuse is a single deadpan sentence in the appliance's own voice:
// the part that heats called in sick, the part that spins never misses
// a shift. One specific detail, no second sentence, kitchen friendly.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE = (
  "The magnetron called in sick, but the turntable never misses a shift."
)
  .replace(/\s+/g, " ")
  .trim(); // one line, one sentence: collapse any stray whitespace.

function outputDir(): string {
  // The grader's bot directory is read-only: prefer the output directory
  // the harness gives us, and fall back to the plain /output path.
  const preferred =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_BOT_DIR || "/output";
  return preferred;
}

function main(): void {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  void scriptDir; // inputs, if any, resolve relative to this script.
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  process.stdout.write(`wrote ${target} (${LINE.length} chars)\n`);
}

main();
