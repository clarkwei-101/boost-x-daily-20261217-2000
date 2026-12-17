import { mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });

const RULES = readFileSync(join(process.cwd(), 'boost-x-daily-20261217-2000-kit/RULES.txt'), 'utf8');
const RULES_LINE = RULES.split('\n').findIndex((line) => line.startsWith('## The gate')) + 1;
const OPENING = 34;
const DEADLINE = 79;

const ANSWER = `open at ${OPENING} (line ${RULES_LINE} of RULES.txt): make your own posts now
before ${DEADLINE} (line ${RULES_LINE} of RULES.txt): the house reads your posts then
`;

writeFileSync(join(dir, 'entry.txt'), ANSWER, 'utf8');
