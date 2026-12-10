// One Line: The Moon's Review of Earth
// Writes a single line — the Moon reviewing Earth after four billion years —
// to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I pull your tides, light your nights, and after four billion years you still wave at me like I'm new here.";

const MAX_CHARS = 140;

// Validates the line against the gate in RULES.txt: UTF-8 text of 1-140
// characters, not only whitespace, and exactly one line (no newline
// characters anywhere). Throws with a specific reason on the first failure
// so a bad line is caught here instead of failing the sealed scorer.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`Line must be 1-${MAX_CHARS} characters, got ${line.length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be exactly one line.");
  }
}

function main(): void {
  validateLine(LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
