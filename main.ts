// Funniest I'm Not a Robot Proof Wins — one sentence (at most 250
// characters and 25 words) proving the writer is human, not AI,
// written to entry.txt in the output directory. Node 22+ (native
// TypeScript type stripping).
// Revision: replaced the draft's generic trait list (tired, hungry,
// forgetful) with one specific incident — failing the CAPTCHA twice,
// apologizing to its traffic lights, and stress-eating a saved biscuit —
// so the sentence proves humanity by embarrassment instead of claiming it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 250;
const WORD_LIMIT = 25;

const line =
  "I failed the CAPTCHA twice, whispered sorry to the traffic lights, then stress-ate the emergency biscuit I'd saved since Tuesday.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if ([...line].length > LIMIT) {
  throw new Error(`entry is ${[...line].length} characters, over the ${LIMIT} limit`);
}
const wordCount = line.trim().split(/\s+/).length;
if (wordCount > WORD_LIMIT) {
  throw new Error(`entry is ${wordCount} words, over the ${WORD_LIMIT}-word limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${[...line].length} chars, ${wordCount} words): ${line}`);
