import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At the next junction, ask the orange seller: we have passed her stall four times and she has begun pointing.";

if (line.length < 1 || line.length > 200) throw new Error("entry out of range");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
