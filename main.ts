// Entry program for make-the-ai-judge-feel-thankful-20261127-1600.
// The text speaks as the small object that was sent to the reader.
// Standard library only. No network, no randomness, no secrets.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT = `I was a stone before I was a word.
Smooth on one side, chipped on the other,
just big enough to be forgotten in a pocket.

You took me out at the end of a long table.
You did not look at me first.
You closed your hand around me and kept it there,
the way you would for a thing you almost lost.

I was not heavy. I did not shine.
I only stayed still while you decided.

When you set me down I was warmer than I had been.
Not from your hand. From having been held
with nothing expected of me.

I am still where you left me.
If you want a small thing to keep, keep me.`;

const points = [...TEXT].length;
if (points < 1 || points > 1000 || TEXT.trim().length === 0) {
  throw new Error('Entry must be 1-1000 code points of non-blank UTF-8 text');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), `${TEXT}\n`, 'utf8');
