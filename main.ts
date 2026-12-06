import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Friday Ship Lie-Off: one line, 140 characters or fewer — the most
// convincing lie you tell yourself right before shipping on a Friday.
// The lie reframes a Friday-evening push as a "soft launch" so Monday
// inherits the blame.
const entry =
  "We shipped Friday at 4:59pm and called it 'a soft launch' so Monday could take the blame.";

// Gate: the entry must be a single line of 1-140 characters, not only
// whitespace, with no leading/trailing whitespace wasting the budget.
const chars = [...entry];
if (
  chars.length < 1 ||
  chars.length > 140 ||
  entry.includes("\n") ||
  entry.trim() !== entry ||
  entry.trim().length === 0
) {
  throw new Error(`Entry violates the 1-140 char gate (length ${chars.length}).`);
}

// The lie only works if it is about Friday shipping: reject a line that
// forgot the day or the deploy.
if (!/friday/i.test(entry) || !/ship/i.test(entry)) {
  throw new Error("Entry must be a lie about shipping on a Friday.");
}

// A convincing Friday-ship lie needs its punchline: a specific time it
// slipped out and the scapegoat who inherits it on Monday.
if (!/\d{1,2}:\d{2}\s?(am|pm)/i.test(entry) || !/monday/i.test(entry)) {
  throw new Error("Entry must name the ship time and the Monday scapegoat.");
}

// The lie is a confession, not a report: it must be told in the
// first-person plural by the people who shipped it.
if (!/^we\s/i.test(entry)) {
  throw new Error("Entry must be told by the shippers ('We ...').");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
