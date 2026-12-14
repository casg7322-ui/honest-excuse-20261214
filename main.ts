import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Too honest to be safe, specific enough to be true: 37 research tabs
// kept alive all week, the answer hiding in the first one, and a draft
// that is finally done even if the dignity is not.
const line =
  "Sorry — I opened 37 tabs Monday, spent Tue–Thu watering them like houseplants so I wouldn't lose my place, then found the answer in tab one at 5pm; draft's done, dignity isn't.";

if (line.length > 280) throw new Error(`excuse is ${line.length} characters`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
