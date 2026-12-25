// Entry: an empty mug pleading for a 3 PM refill.
// The humor comes from the mug acting like an exhausted coworker.
// It claims to run on fumes and desk dust by mid-afternoon.
// A refill is requested before the mug starts judging choices.
// The joke lands with a list the mug says it already prepared.
// Output is a single line, checked to stay within 160 characters.
// Empty Mug, 3 PM — one text, 160 characters.
// Writes the mug's afternoon refill plea to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "It's 3 PM and I'm running on fumes and desk dust. Refill me before I start judging your life choices — I already have a list.";
if (line.length > 160) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
