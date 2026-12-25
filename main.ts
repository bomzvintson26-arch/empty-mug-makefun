import { mkdirSync, writeFileSync } from "node:fs";
const line = "It's 3 PM and I'm running on fumes and desk dust. Refill me before I start judging your life choices — I already have a list.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
