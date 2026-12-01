import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My AI passed the bar exam and writes my code, yet still can't get past a 'click every traffic light' box designed to keep robots like it out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
