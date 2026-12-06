// The Friday Ship Lie-Off — entry program.
//
// The entry is one line: the most convincing lie a developer tells
// themselves right before shipping on a Friday, the one that gets the
// deploy button pushed. It is written to /output/entry.txt, the only
// file the gate reads, and mirrored next to this file for local checks.
//
// The lie, in two beats. Setup: Friday-me ships now so Monday-me
// inherits a clean inbox — the work is not done, it is rescheduled
// onto a future self who cannot object. Punch: "Monday-me is going
// to love Friday-me for this" — the shipper is already taking credit
// for a favour nobody asked for, and feeling generous about it.
// First person, Friday named, no off-by-one, no works-on-my-machine.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const GATE_MIN = 1;
const GATE_MAX = 140;

const SETUP = "If I ship this now, Monday-me wakes up to a clean inbox";
const PUNCH = "and Monday-me is going to love Friday-me for this.";
const LINE = `${SETUP} — ${PUNCH}`;

// The gate: UTF-8 text, 1 to 140 characters, not only white space,
// and a single line — no newline may sneak into the file.
const length = [...LINE].length;
if (length < GATE_MIN || length > GATE_MAX) {
  throw new Error(`entry is ${length} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Mirror beside this file so a local run can be inspected directly.
// The grader runs with a read-only cwd, so a failed mirror is fine.
try {
  writeFileSync(new URL("./entry.txt", import.meta.url), LINE, "utf8");
} catch {
  // /output is the real target; the mirror is only a convenience.
}

// Read back exactly what the gate will read: one line, byte-identical
// to the intended text, with no trailing newline added by the writer.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
if ([...written].length !== length || Buffer.byteLength(written, "utf8") > GATE_MAX) {
  throw new Error("entry.txt failed the length re-check");
}
console.log(`wrote ${length} characters to /output/entry.txt`);
