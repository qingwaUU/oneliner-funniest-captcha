import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "You have failed this test three times. A robot would have passed by now. Think about that while you pick the buses.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${entry}\n`);
// The CAPTCHA speaks: three strikes, and the machine rubs it in —
// a robot would have cleared this test on the first try.
