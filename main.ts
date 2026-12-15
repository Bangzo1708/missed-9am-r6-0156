// Missed the 9 AM Call? Best One-Line Excuse Wins (rebuild r6)
//
// Three candidates were weighed against the judge's brief: a real
// one-line excuse for that missed call, believable as something lived
// that morning, a joke that lands with no explanation, tight wording,
// and no alarm-clock / traffic / oversleeping cliches.
//
//   1. "I was on hold with my bank from 8:30; they answered at 9:00
//      sharp — the one appointment they kept."
//      Clever irony and very sendable, but it is a wordplay line more
//      than a scene: nothing to picture, so it is easier to forget
//      next to a visual entry in a pairwise comparison.
//   2. "My shower head snapped off at 8:50, so at nine I was holding
//      back a geyser with a shampoo bottle."
//      Strong slapstick image and a clear reason to be busy at nine,
//      but a snapped shower head is a rarer, harder-to-believe
//      accident, and "geyser" slightly overstates it.
//   3. "Sorry — at 8:55 my toddler hid my phone in the washing
//      machine and proudly pressed 'delicates'."
//      Chosen. The 8:55 timestamp puts the disaster five minutes
//      before the call, the phone in the machine explains exactly
//      why the call could not be answered, and the whole scene is
//      visible in one glance. "Proudly" gives the toddler a character
//      in one word, and the punch is saved for the final word:
//      'delicates' is both the washing setting and a quiet verdict
//      on the phone's chances. No alarm, no traffic, no oversleeping,
//      and it reads like a message a real person would actually send.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry — at 8:55 my toddler hid my phone in the washing machine and proudly pressed 'delicates'.";

// The gate wants UTF-8 text of 1 to 120 characters, not only white
// space, on a single line. Fail loudly here rather than write an
// entry the sealed scorer would mark invalid.
function validateExcuse(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("excuse must not be empty or only white space");
  }
  if (text !== text.trim()) {
    throw new Error("excuse must not have leading or trailing white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  // Count code points, not UTF-16 units, so the em dash and any other
  // non-ASCII punctuation are measured the way the gate counts them.
  const characterCount = [...text].length;
  if (characterCount < 1 || characterCount > 120) {
    throw new Error(
      `excuse must be 1-120 characters, got ${characterCount}`,
    );
  }
}

function main(): void {
  validateExcuse(EXCUSE);

  // The grader runs this with /output as the destination; OUTPUT_DIR
  // lets the same program be exercised locally without touching it.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
}

main();
