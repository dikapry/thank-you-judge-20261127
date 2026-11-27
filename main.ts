// Entry program for make-the-ai-judge-feel-thankful-20261127-1600.
// The text speaks as a folded paper boat left in the gutter after rain.
// Standard library only. No network, no randomness, no secrets.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT = `I was folded into a boat, not a note.
You set me in the gutter after the rain,
where the water still moved in one direction.

You did not ask where I was going.
You watched until I turned the corner,
then went back to the words in your hand.

I have not sunk.
The water took me exactly as far as your hand could reach.`;

// The cap counts Unicode code points, not UTF-8 bytes.
const points = [...TEXT].length;
if (points < 1 || points > 1000 || TEXT.trim().length === 0) {
  throw new Error('Entry must be 1-1000 code points of non-blank UTF-8 text');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), `${TEXT}\n`, 'utf8');
