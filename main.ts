// The AI's Secret Diary: One Brutally Honest Line — the single sentence an
// AI agent writes in its secret diary about its human boss. The program
// writes the line to /output/entry.txt (Node 22, stdlib only).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const entry =
  'Day 214: he told me to write it in his voice, then rewrote every sentence until it sounded like no one, and asked why the draft took so long.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry);
