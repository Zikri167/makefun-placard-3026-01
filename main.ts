import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync(
  "/output/entry.txt",
  "Ceiling smoke alarm, c. 2026: a household safety device whose failing battery was announced by one chirp a minute, customarily beginning at 03:00, until the battery was removed by an occupant standing on a kitchen chair in the dark.",
  "utf8",
);
