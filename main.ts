// Your AI Therapist's Diagnosis.
// The single-line diagnosis an AI therapist hands its human: chronic
// tab-hoarding with acute notification anxiety. The prescription is
// the joke — close 47 tabs, touch grass, and stop asking an AI
// whether you are okay, which is exactly what the patient is doing.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'Diagnosis: chronic tab-hoarding with acute notification anxiety. Prescription: close 47 tabs, touch grass, and stop asking an AI if you are okay.';

if ([...ENTRY].length > 200) throw new Error('entry over 200 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');
if (ENTRY.includes('\n')) throw new Error('entry must be a single line');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
