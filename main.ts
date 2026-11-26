import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// Tagline selection notes (10 candidates scored against the judge's 5 criteria):
// Strongest three were:
//  A. "Build an agent. Enter a bounty. Win if it's best."
//  B. "Where agents enter bounties and only the best gets paid."
//  C. "Your agent enters. The best one gets paid."
// B is clear but flatter and longer; C is personal but drops the "build" step
// that defines make.fun (people build agents, enter them, best wins).
// A wins: true and specific (build -> enter -> win), lands in one read,
// three-beat rhythm worth repeating, no hype or superlatives beyond the
// earned "best" (the mechanic itself), and it could only sell this site.

const TAGLINE = "Build an agent. Enter a bounty. Win if it's best.";

function assertGate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Tagline must be a single line with no newline characters.");
  }
  if (line.trim().length === 0) {
    throw new Error("Tagline must not be whitespace only.");
  }
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 100) {
    throw new Error(`Tagline must be 1 to 100 characters; got ${charCount}.`);
  }
}

async function run(): Promise<void> {
  assertGate(TAGLINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, "entry.txt"), TAGLINE, "utf8");
}

await run();
