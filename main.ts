import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One text, sent by a dog who has already eaten elsewhere.
const message =
  "i dug under the fence, ate Mrs. Chen's meatloaf, and came home. " +
  "she thinks you're starving me. she's bringing more";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), message + "\n", "utf8");
