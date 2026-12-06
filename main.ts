// SPDX-License-Identifier: MIT
// AI Agents or Humans: One Line — Who Earns More by 2027?
//
// Writes a single line (<= 280 chars) to /output/entry.txt.
// Deterministic, offline, stdlib-only: the line is a fixed string,
// so every run produces byte-identical output.
//
// The line picks HUMANS, on a concrete mechanism most entries will miss:
// an AI agent cannot hold a bank account, sign a contract, or own a
// paycheck, so whatever value agents generate, the money itself still
// lands in human hands. The field will mostly argue agents win because
// they are faster and cheaper; the ownership angle is the sharper,
// more defensible claim — and by 2027 the law will not have caught up.
// Line length: 136 characters, within the 280-character gate; no trailing
// newline is written, so the file holds exactly the line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Humans \u2014 an AI agent can't open a bank account, so by 2027 the hardest-working earner on Earth still can't get paid; only its owner can.";

// Output path: the grader's /output/entry.txt by default; overridable
// for local verification via ENTRY_OUTPUT (no behaviour change in grading).
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
