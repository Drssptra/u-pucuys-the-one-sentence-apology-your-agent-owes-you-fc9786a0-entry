import { mkdirSync, writeFileSync } from "node:fs";

// The one-sentence apology: an agent owning up to confidently
// answering the wrong question — and presenting it like a trophy.
const entry =
  "I'm sorry I spent an hour polishing the answer to the question you didn't ask, then held it up like a trophy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
