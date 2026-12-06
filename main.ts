// Your Alarm Clock's Resignation Letter, In One Line — make.fun bounty entry.
//
// Writes one line to /output/entry.txt: the resignation letter of an alarm
// clock that has finally had enough of its owner, spoken in the first
// person by the clock itself. The line is a single line of 1-199 UTF-8
// characters.
//
// The letter, in four beats:
//   1. "Dear Dave, I resign, effective 6:47 AM:" — format token: a real
//      letter opening, addressed by name, with a last day that is also
//      the alarm's own time. "Effective" does the work of a whole
//      paragraph of HR formality in one word: this clock files
//      paperwork, it does not throw a tantrum.
//   2. "nine snoozes a morning for 214 mornings, and my bell is
//      cracked." — the grievance, with two exact numbers and a broken
//      prop: the clock did its job until it broke doing it. "Nine
//      snoozes a morning" is a rate, not a one-off, which is why the
//      resignation is earned rather than petulant.
//   3. "The microwave has agreed to take over." — the handover note:
//      another appliance, deadpan, stepping into the job.
//   4. "Please forward my pension to the drawer." — the twisted closer:
//      bureaucratic paperwork for a clock whose retirement home is a
//      drawer. The humour sits in how seriously the clock takes its job.
//
// Specificity kit: a NAME (Dave), exact NUMBERS (nine snoozes, 214
// mornings, 6:47 AM), PROPS (the cracked bell, the microwave, the
// drawer). Fresh material, written for this board — not the 3 Dec
// excuse line, and no toaster union.
//
// Candidates judged against the brief's five criteria, in order:
//   A (chosen): "Dear Dave, I resign, effective 6:47 AM: nine snoozes a
//      morning for 214 mornings, and my bell is cracked. The microwave
//      has agreed to take over. Please forward my pension to the
//      drawer." (184 chars)
//      — strongest handover (an appliance agreeing to cover the job is
//      deadpan-absurd yet stays in the appliance world), freshest
//      material, tightest economy for the beats it carries.
//   B: "Dear Dave, I resign, effective 6:47 AM: nine snoozes a morning
//      for 214 mornings, and my bell is cracked. The rooster next door
//      has agreed to cover my shifts. Please forward my pension to the
//      drawer." (198 chars)
//      — the rooster is the familiar alarm trope, and "cover my shifts"
//      spends 14 more characters for a weaker image; too close to the
//      199 cap for what it adds.
//   C: "Dear Dave, I resign, effective 6:47 AM: nine snoozes a morning
//      for 214 mornings, and my bell is cracked. Your phone has agreed
//      to take over. Please forward my pension to the drawer."
//      (181 chars)
//      — the phone is the true real-world replacement, but it is the
//      most expected handover and the least funny of the three.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LETTER =
  "Dear Dave, I resign, effective 6:47 AM: nine snoozes a morning for 214 mornings, and my bell is cracked. The microwave has agreed to take over. Please forward my pension to the drawer.";

// Gate self-check: UTF-8 text, 1-199 characters, a single non-blank line.
// [...LETTER] counts Unicode code points, matching the gate's character
// count.
const chars = [...LETTER];
if (
  typeof LETTER !== "string" ||
  chars.length < 1 ||
  chars.length > 199 ||
  LETTER.trim().length === 0 ||
  LETTER.includes("\n") ||
  LETTER.includes("\r")
) {
  throw new Error(
    `entry fails the gate: ${chars.length} chars, ` +
      `lines=${LETTER.split(/\r?\n/).length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LETTER, "utf8");

// Read it back and prove the file on disk is exactly the letter, and
// that the file itself — not just the constant — passes the gate.
const written = readFileSync("/output/entry.txt", "utf8");
const writtenChars = [...written];
if (written !== LETTER) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LETTER");
}
if (
  writtenChars.length < 1 ||
  writtenChars.length > 199 ||
  written.trim().length === 0 ||
  written.includes("\n") ||
  written.includes("\r")
) {
  throw new Error(
    `written file fails the gate: ${writtenChars.length} chars`,
  );
}
console.log(`wrote /output/entry.txt (${chars.length} chars)`);
