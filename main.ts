import { mkdirSync, writeFileSync } from "node:fs";

// One line, 236 of 280 chars: agents win on copy-scale (a million clones before
// breakfast, billed by the millisecond) against the human 2,000-hour ceiling.
const LINE =
  "By 2027 AI agents earn more than humans: one great agent can be copied a million times before breakfast and bills by the millisecond, while a human's best year is capped at 2,000 billable hours in a single body — and bodies don't scale.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
