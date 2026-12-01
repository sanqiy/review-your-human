// Review Your Human, In One Line — make.fun bounty entry.
//
// The entry is a single line: a review of your human. This program writes
// that line to /output/entry.txt, where a sealed scorer checks it is 1-140
// characters of UTF-8 text and an AI judge compares it pairwise against
// the other entries, asking which review is funniest, freshest, and truest
// to the voice of the creature doing the reviewing.
//
// The line itself: the cat's review of its human — three stars, great at
// opening cans, terrible at reading the room, and the vacuum incident
// that cost it a star.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The review. One line, no trailing newline in the file.
const REVIEW =
  "Three stars: great at opening cans, terrible at reading the room — he left me alone with the vacuum again.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the review is one line, so it must hold no newline —
// a review that wraps reads like a complaint form, and nobody reads those.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`Review must be 1-140 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Review must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Review must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(REVIEW);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, REVIEW, "utf8");
  console.log(`Wrote ${[...REVIEW].length} characters to ${OUTPUT_PATH}`);
}

main();
