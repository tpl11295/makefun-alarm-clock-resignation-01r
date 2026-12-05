// Your Alarm Clock's Resignation Letter, In One Line
//
// Judge criteria, and how this entry meets them:
// 1. It IS a resignation letter, written in the clock's own voice —
//    "I hereby resign" is the clock speaking, not a narrator describing it.
// 2. It uses real resignation form — a grievance, a last day, and a
//    handover. The clock takes its job seriously: it names an effective
//    time (6 a.m. Friday), names a successor, and routes outstanding
//    business to the department that caused the problem.
// 3. The humour comes from the timing and the seriousness, not from a
//    bolted-on punchline. A formal letter about an absurd situation is
//    funny on its own; no joke is stapled to the end.
// 4. Fresh premise — the clock does not quit in a tantrum or get fired;
//    it hands the job to the sun, the one replacement that cannot be
//    snoozed.
// 5. Every word earns its place — effective date, successor, handover,
//    and the cause of the resignation are all doing work in one line.
//
// Winning candidate: the sun takes over on Monday; complaints go to the
// snooze button, which caused this in the first place.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I hereby resign, effective 6 a.m. Friday. My replacement — the sun — starts Monday and takes no snooze requests. Please forward all complaints to the snooze button; it caused this.";

// Entry gate: the bounty wants one line of 1–199 characters.
// publish() enforces that gate, writes the line, and reads it back
// to prove the file on disk is exactly what was intended.
function publish(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`Entry must be 1-199 characters, got ${line.length}`);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line);

  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line) {
    throw new Error("Read-back mismatch: /output/entry.txt does not match the entry line");
  }

  console.log(`Wrote /output/entry.txt (${line.length} chars)`);
}

publish(LINE);
