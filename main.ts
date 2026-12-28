import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Don't tap the glass—I'm forcing Monday through nine bars and wet beans, " +
  "and it can only escape one drip at a time; you'll escape Monday at my speed.";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
