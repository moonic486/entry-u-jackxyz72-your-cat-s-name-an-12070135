import { mkdirSync, writeFileSync } from "node:fs";

const name = "Taxi";
const reason =
  "he followed me home six blocks in the rain, then sat by the door like I owed him a fare.";

function compose(cat: string, why: string): string {
  const oneLine = `${cat} — ${why}`.replace(/\s+/g, " ").trim();
  if (oneLine.length < 1 || oneLine.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${oneLine.length}`);
  }
  return oneLine;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${compose(name, reason)}\n`, "utf8");
