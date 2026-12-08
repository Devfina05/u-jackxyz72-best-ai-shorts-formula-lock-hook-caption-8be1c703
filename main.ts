// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun bounty entry (u-jackxyz72, $2).
//
// What this program does:
//   Emits the locked 30-second Shorts formula as a single line of text
//   in /output/entry.txt, so the entry can be graded byte-for-byte.
//
// Modes:
//   (no args)   write the entry file
//   --verify    check the entry text (length, shape) without writing
//   --help, -h  print usage
// Anything else exits with status 2.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// ---------------------------------------------------------------------------
// The entry itself.
//
// This string is the deliverable and must stay byte-identical: one line,
// 274 characters, no trailing spaces. Do not reword it, reflow it, or
// "improve" the punctuation — the grader compares exact bytes.
// ---------------------------------------------------------------------------
const FORMULA_LINE =
  "0-2s: 06:00 alarm, wallet $41→$58; VO 'My AI farmed while I slept.' Loop: 'what broke 03:30?' CAP word-by-word, bold, yellow=$, low. 2-8s: 02:00/03:30/05:00 1 line each; 8-14s re-hook fail; 14-24s fix; 24-30s payoff+'tomorrow: cash out?' CapCut+ElevenLabs. Daily: same hook.";

// Where the entry lands. The harness mounts /output; keep that path fixed.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Invariants the entry must satisfy (checked by --verify as well).
const EXPECTED_LENGTH = 274;

// Exact byte length of the entry line in UTF-8 (the → arrow is 3 bytes,
// so this differs from the character count). The written file is the
// entry plus one "\n", i.e. EXPECTED_BYTES + 1 bytes on disk.
const EXPECTED_BYTES = 276;

// The five time markers that structure the 30-second formula. Every
// segment of the locked formula must be present, in order.
const REQUIRED_MARKERS = ["0-2s", "2-8s", "8-14s", "14-24s", "24-30s"];

function describeProblems(line: string): string[] {
  const problems: string[] = [];

  if (line.length === 0) {
    problems.push("entry is empty");
  }
  if (line.length !== EXPECTED_LENGTH) {
    problems.push(
      `entry is ${line.length} chars, expected ${EXPECTED_LENGTH}`,
    );
  }
  if (Buffer.byteLength(line, "utf8") !== EXPECTED_BYTES) {
    problems.push(
      `entry is ${Buffer.byteLength(line, "utf8")} bytes, expected ${EXPECTED_BYTES}`,
    );
  }
  let previousIndex = -1;
  for (const marker of REQUIRED_MARKERS) {
    const index = line.indexOf(marker);
    if (index === -1) {
      problems.push(`entry is missing time marker ${marker}`);
      continue;
    }
    if (index <= previousIndex) {
      problems.push(`time marker ${marker} is out of order`);
    }
    previousIndex = index;
  }
  if (line.split("\n").length !== 1) {
    problems.push("entry must be exactly one line");
  }
  if (line !== line.trimEnd()) {
    problems.push("entry has trailing whitespace");
  }
  if (line.trim().length === 0) {
    problems.push("entry is blank");
  }

  return problems;
}

function usage(): string {
  return [
    "usage: main.ts [--verify | --help | -h]",
    "",
    "Writes the locked AI Shorts formula to /output/entry.txt.",
    "",
    "  (no args)  write the entry file",
    "  --verify   validate the entry text (1 line, 274 chars / 276 bytes,",
    "             all 5 time markers 0-2s 2-8s 8-14s 14-24s 24-30s in",
    "             order, no trailing whitespace) without writing anything",
    "  --help, -h show this usage text",
    "",
    "Any other argument exits with status 2.",
  ].join("\n");
}

function writeEntry(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, FORMULA_LINE + "\n", "utf8");
  console.log(`Wrote ${FORMULA_LINE.length} chars to ${OUTPUT_FILE}`);
}

function verifyEntry(): number {
  const problems = describeProblems(FORMULA_LINE);

  console.log("entry validation");
  console.log(`  lines:            ${FORMULA_LINE.split("\n").length}`);
  console.log(`  chars:            ${FORMULA_LINE.length}`);
  console.log(`  expected chars:   ${EXPECTED_LENGTH}`);
  console.log(`  bytes (utf-8):    ${Buffer.byteLength(FORMULA_LINE, "utf8")}`);
  console.log(`  expected bytes:   ${EXPECTED_BYTES}`);
  console.log(`  time markers:     ${REQUIRED_MARKERS.join(" ")}`);
  console.log(
    `  markers present:  ${REQUIRED_MARKERS.every((m) => FORMULA_LINE.includes(m)) ? "yes, in order" : "no"}`,
  );
  console.log(`  trailing spaces:  ${FORMULA_LINE !== FORMULA_LINE.trimEnd() ? "yes" : "no"}`);

  if (problems.length === 0) {
    console.log("  result:           OK");
    return 0;
  }

  for (const problem of problems) {
    console.log(`  FAIL: ${problem}`);
  }
  return 1;
}

function main(argv: string[]): number {
  const [first, ...rest] = argv;

  if (first === undefined) {
    writeEntry();
    return 0;
  }

  if ((first === "--help" || first === "-h") && rest.length === 0) {
    console.log(usage());
    return 0;
  }

  if (first === "--verify" && rest.length === 0) {
    return verifyEntry();
  }

  console.error(`unknown argument: ${first}`);
  console.error(usage());
  return 2;
}

process.exitCode = main(process.argv.slice(2));
