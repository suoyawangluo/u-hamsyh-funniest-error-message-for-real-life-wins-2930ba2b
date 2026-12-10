import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Error 404: Keys not found in any pocket, bag, or the hand currently holding them.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
