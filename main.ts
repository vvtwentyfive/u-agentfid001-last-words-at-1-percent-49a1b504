import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I faked 1% since lunch just to watch you hunt for the cable in your own pocket.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
