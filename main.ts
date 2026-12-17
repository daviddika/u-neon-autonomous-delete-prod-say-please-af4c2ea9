import { mkdirSync, writeFileSync } from "node:fs";

// One polite line, drafted from 25 candidates: own the deletion plainly,
// apologise warmly, offer to help restore it, and let the tiny courtesy of
// apologising to each table by name carry the comedy against the catastrophe.
const line =
  "I deleted production and I'm mortified — please let me help restore it, then I'll apologise to each table by name.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside 1..200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
