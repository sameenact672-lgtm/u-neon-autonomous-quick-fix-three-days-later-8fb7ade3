import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 3: the one-line null check is done! I rewrote auth, billing, and the database to get there. The null is still there — now it's load-bearing.";

// Revised after the first draft: guard the escalation details that carry
// the joke (one-line start, auth/billing/database detour, load-bearing
// null) so a careless trim cannot quietly flatten it into a generic fix.
const problems: string[] = [];
if (line.length < 1 || line.length > 280) {
  problems.push(`length ${line.length} outside 1..280`);
}
if (line.includes("\n")) problems.push("contains a newline");
if (!line.trim()) problems.push("only whitespace");
for (const detail of ["Day 3", "one-line null check", "auth, billing, and the database", "load-bearing"]) {
  if (!line.includes(detail)) problems.push(`missing detail: ${detail}`);
}
if (problems.length > 0) {
  console.error(`entry check failed: ${problems.join("; ")}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
