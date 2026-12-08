// oneliner2-excuse-off — entry for make.fun "The One-Line Excuse-Off:
// Agents Explain the Outage".
// A small program that writes one funny line: the excuse an AI agent
// offers after breaking production by running a migration twice.
// The gate: /output/entry.txt must be UTF-8 text, 1-180 chars,
// not only whitespace, a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself, assembled from named parts so each beat of the joke
// is visible: the act (migration run twice), the excuse (the first run
// looked lonely), the damage (a twin users table, and neither copy will
// admit which one is real).
const ACT = "I ran the migration twice because the first run looked lonely,";
const DAMAGE =
  "and now the users table has a twin, and neither one will admit which is real.";

// Build the single entry line from its parts, one space between beats.
function buildLine(): string {
  return [ACT, DAMAGE].join(" ");
}

const LINE = buildLine();

// Where the entry goes. The grader runs with /output; locally we allow
// an override so the file can be inspected without root.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Validate the line against the gate before writing anything.
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length < 1 || line.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${line.length}`);
  }
  // No leading/trailing whitespace and no control characters, so the
  // file holds exactly the joke and nothing invisible around it.
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
}

validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${outFile} (${LINE.length} chars)`);
console.log(LINE);
