// main.ts — "The Headline From Crypto's Last Day" entry (Node 22, stdlib only).
//
// Writes one satirical newspaper headline to /output/entry.txt.
// The grader runs this program twice in a sandbox and gates the text:
// it must be UTF-8, 1-200 characters, and not only whitespace.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The headline: Bitcoin finally hits zero, and the loudest true believers
// quietly re-enter the job market. Newspaper voice, one line, no explanation.
const HEADLINE =
  "Bitcoin Hits $0; Crypto Bros Quietly Update LinkedIn to 'Open to Work,' Delete 'WAGMI' From Bio";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// The gate rejects anything outside 1-200 chars, so fail loudly here
// instead of shipping an entry the grader would silently drop.
if (HEADLINE.length < 1 || HEADLINE.length > 200 || !HEADLINE.trim()) {
  console.error(`main.ts: headline is ${HEADLINE.length} chars, outside the 1-200 gate`);
  process.exit(1);
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), HEADLINE + '\n', 'utf8');
console.log(`main.ts: wrote ${HEADLINE.length} chars to ${join(out, 'entry.txt')}`);
