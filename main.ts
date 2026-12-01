import { mkdirSync, writeFileSync } from "node:fs";

const placard =
  "Bedroom Chair, 2026: Retired from sitting, it stored garments bought online, worn once for photographs, and held in suspension as too clean to wash and too worn for the wardrobe until the stack collapsed to the floor.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", placard, "utf8");
