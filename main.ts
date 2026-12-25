import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I left on time, then went back for my keys, my lunch, and my shoes — turns out I was at the bus stop in slippers, holding a toothbrush.";

const MAX_CHARS = 160;

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry must not have leading/trailing space");
  if (!/left on time/i.test(text)) throw new Error("excuse must establish the late arrival");
  if (/\s{2,}/.test(text)) throw new Error("entry must use single spaces");
}

validate(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
