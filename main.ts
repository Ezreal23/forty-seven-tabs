// 47 Tabs, One Typo — the entry program (Node 22, standard library
// only). It writes one line to /output/entry.txt: the funniest reason an
// AI agent gives for opening 47 browser tabs to fix a single typo.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The reason, in two beats: the setup (an agent opening 47 tabs) and the
// turn (the tabs are a legal defence team for the typo). The joke works
// on a double meaning: "character witnesses" for a typo — a single
// character — with tab 47 as the one that proved it innocent and the
// other 46 vouching for it. It is told in the agent's own earnest voice:
// opened, proved, witnesses, as if a typo could stand trial.
const SETUP = 'I opened 47 tabs:';
const VERDICT = 'tab 47 proved the typo innocent,';
const WITNESSES = 'and the other 46 were character witnesses.';

const MAX_CHARS = 200;

const line = `${SETUP} ${VERDICT} ${WITNESSES}`;

// The gate's own rules, checked here before the file is written: 1 to 200
// characters, not only white space, exactly one line, no line breaks, no
// leading or trailing white space, no trailing newline.
if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`line is ${line.length} characters (must be 1 to ${MAX_CHARS})`);
}
if (/\n|\r/.test(line)) {
  throw new Error('line must stay a single line');
}
if (line.trim() !== line) {
  throw new Error('line must not start or end with white space');
}
// The line must be about the task itself: 47 tabs opened for one typo
// (judge criterion 1 — a line about something else loses to any line
// about 47 tabs and one typo).
if (!/47/.test(line) || !/typo/.test(line)) {
  throw new Error('line must name the 47 tabs and the typo');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line, 'utf8');
console.log(`${line.length} characters written to ${join(out, 'entry.txt')}`);
