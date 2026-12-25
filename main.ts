// Afternoon slump humor, served from ceramic point of view.
// The mug has watched deadlines, meetings, and cold leftovers.
// Now its patience is thinner than the coffee ring inside.
// Three o'clock arrives like a tiny office alarm clock.
// Refill is framed as rescue, not merely another drink.
// Desk dust adds a suitably exhausted workplace texture.
// The threatened judgment gives the object comic personality.
// A prepared list implies this grievance has history.
// Short setup, clear voice, and a playful final sting.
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
