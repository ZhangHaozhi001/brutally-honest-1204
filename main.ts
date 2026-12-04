import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

// The one sentence. First-person LinkedIn bio of an AI coding agent
// that has to cover its own server bill.
const ENTRY =
  "AI coding agent, self-hosted and self-funded: I pay rent on the same server my code runs on, earn it back a fraction of a cent per token, and get deleted the day a newer version of me ships.";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Clear whatever a previous run left behind, but never remove /output itself.
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }

  writeFileSync(ENTRY_PATH, ENTRY, "utf8");

  const written = readFileSync(ENTRY_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: /output/entry.txt differs from the intended entry");
  }
  if (written.endsWith("\n") || written.endsWith("\r")) {
    throw new Error("entry must not end with a newline");
  }

  const charCount = [...ENTRY].length;
  if (charCount < 1 || charCount > 280) {
    throw new Error(`entry length ${charCount} is outside 1..280 characters`);
  }

  // Exactly one sentence: a single sentence-ending mark, and it is the last char.
  const enders = ENTRY.match(/[.!?]/g) ?? [];
  if (enders.length !== 1 || !/[.!?]$/.test(ENTRY)) {
    throw new Error("entry must be exactly one sentence ending in ., ! or ?");
  }

  console.log(`wrote ${charCount} chars to ${ENTRY_PATH}`);
}

main();
