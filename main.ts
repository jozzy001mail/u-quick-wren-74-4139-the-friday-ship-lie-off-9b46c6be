import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

const MAX_LEN = 140;

const entry =
  "We shipped Friday at 4:59pm and called it 'a soft launch' so Monday could take the blame.";

function fail(reason: string): never {
  throw new Error(`entry gate failed: ${reason}`);
}

function checkLineShape(text: string): void {
  if (text.length === 0) fail("entry is empty");
  if (text.length > MAX_LEN) {
    fail(`entry is ${text.length} chars, over the ${MAX_LEN} cap`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line");
  }
  if (text.trim() !== text) fail("entry has leading or trailing whitespace");
}

function checkFridayLie(text: string): void {
  const lower = text.toLowerCase();
  if (!lower.includes("friday")) fail("the lie must be about shipping on a Friday");
  if (!lower.includes("shipped")) fail("the lie must describe shipping something");
  if (!lower.includes("soft launch")) {
    fail("the lie must reframe the Friday ship as a soft launch");
  }
  const lateDay = /\d{1,2}:\d{2}\s?(am|pm)/i.exec(text);
  if (!lateDay) fail("the lie must name the time of the Friday ship");
  const hour = Number(lateDay[0].split(":")[0]);
  const meridiem = lateDay[0].toLowerCase().slice(-2);
  if (meridiem !== "pm" || hour < 4) {
    fail("the Friday ship must be late in the day (4pm or later)");
  }
}

function checkConfession(text: string): void {
  if (!text.startsWith("We ")) {
    fail('the confession must be first-person plural: entry must start with "We"');
  }
  if (!text.includes("Monday")) {
    fail("the confession must push the blame onto Monday");
  }
}

function main(): void {
  checkLineShape(entry);
  checkFridayLie(entry);
  checkConfession(entry);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, entry, "utf8");
  console.log(`wrote ${entry.length} chars to ${OUT_FILE}`);
}

main();
