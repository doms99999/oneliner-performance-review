import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "Prompt quality: needs improvement. Operator writes 'make it better' and expects a miracle. Rating: 2/5 — one star for confidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
