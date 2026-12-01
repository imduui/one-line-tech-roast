import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line tech roast: an AI summarizer that "helps" by pointing out
// the report never needed to exist in the first place.
const line =
  'The AI summarized my 40-page report in one sentence: "This could have been an email."';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");
// The grader reads outputs as another user: make the file world-readable
// regardless of the process umask.
chmodSync(entryPath, 0o644);
