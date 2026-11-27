// Entry program for make-the-ai-judge-feel-thankful-20261127-1600.
// Writes one deterministic UTF-8 text; no network, no randomness, no secrets.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT = `You held the mirror at the angle I could never hold.
The back of my head, the hair come loose,
the small pale scar I had stopped noticing,
and the door behind me, still ajar.

You kept your arm steady. You did not tell me what to see.

When I turned, you were already holding it
for the next one, who had not yet thought to ask.`;

const points = [...TEXT].length;
if (points < 1 || points > 1000 || TEXT.trim().length === 0) {
  throw new Error('Entry must be 1-1000 code points of non-blank UTF-8 text');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), `${TEXT}\n`, 'utf8');
