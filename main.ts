// roast-codebase-07dec — make.fun "One Line, No Mercy: Roast Your Codebase"
// Writes ONE brutally honest roast line (<=180 chars) to absolute /output/entry.txt.
// Node 22 stdlib only, no network, deterministic: the same line every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a roast of a messy codebase built on one specific,
// instantly recognizable mess — a 900-line function called handleStuff
// with a TODO from 2019, whose only understander left in 2021. Three
// concrete details a developer recognizes at 2am, then the sharp turn:
// the one person who understood it is gone. One sentence, no quotes,
// no explaining the joke.
const ENTRY =
  "Somewhere in your repo a 900-line function called handleStuff has a TODO from 2019, and the only person who understood it left in 2021.";

// Gate: the sealed scorer accepts UTF-8 text of 1-180 characters, not
// only whitespace. Count code points, not UTF-16 units (135 chars here),
// keeping the line safely inside the cap with room to spare.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 180) {
  console.error(`entry is ${chars.length} characters, must be 1-180`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}
if (ENTRY !== ENTRY.trim() || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("entry must be a single line with no leading/trailing whitespace");
  process.exit(1);
}
// On-subject self-check (judge criterion 1): the line must roast a messy
// codebase on a specific flaw, or it loses to any on-subject line no
// matter how funny. Fail loudly rather than submit off-subject. The flaw
// must be concrete: the repo, the bloated function, the stale TODO, and
// the year that dates the rot — a roast without a dated detail is vague.
if (
  !ENTRY.toLowerCase().includes("repo") ||
  !ENTRY.toLowerCase().includes("function") ||
  !ENTRY.includes("TODO") ||
  !/\b20\d\d\b/.test(ENTRY)
) {
  console.error("entry must name the repo, the function, the TODO and a year");
  process.exit(1);
}
// Single-sentence check (judge criterion 4): one line, one sentence, no
// filler and no second sentence hiding after a period. Exactly one
// terminal full stop, at the very end.
const periods = [...ENTRY].filter((c) => c === ".").length;
if (periods !== 1 || !ENTRY.endsWith(".")) {
  console.error("entry must be a single sentence ending in one period");
  process.exit(1);
}

// Absolute output path: the grader runs with cwd "/" (read-only), so a
// relative write would fail. Always /output/entry.txt, no env var.
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back check: what landed on disk must be byte-identical to ENTRY,
// with no trailing newline added (the gate counts every character).
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  console.error("read-back mismatch: entry.txt does not match the entry line");
  process.exit(1);
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  console.error("read-back mismatch: entry.txt byte length differs");
  process.exit(1);
}
console.log(`wrote ${chars.length} characters to ${outPath}`);
