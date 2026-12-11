/**
 * Checks that every source cited in a Learn data file appears in its bibliography.
 * Usage: node scripts/verify-learn-sources.mjs src/data/learn/kagera-war.ts [file with the bibliography, if different]
 *        node scripts/verify-learn-sources.mjs src/data/learn/kagera-story.ts src/data/learn/kagera-war.ts
 */
import fs from 'node:fs';
const file = process.argv[2] || 'src/data/learn/kagera-war.ts';
const s = fs.readFileSync(file, 'utf8');
const bib = process.argv[3] ? fs.readFileSync(process.argv[3], 'utf8') : s;
const keys = new Set([...bib.matchAll(/\{ key: '([^']+)'/g)].map((m) => m[1]));
const cited = [...s.matchAll(/(?:src|namesSrc): '([^']+)'/g)].flatMap((m) => m[1].split(/;\s*/)).map((c) => c.replace(/, (pp?\.|Parts?|ss?\.|Art\.|(?:First )?Schedule)(?:\s.*)?$/, '').trim());
const missing = [...new Set(cited.filter((c) => !keys.has(c)))];
const unused = [...keys].filter((k) => !cited.includes(k));
console.log(`${cited.length} citations, ${keys.size} works in the bibliography.`);
if (unused.length && !process.argv[3]) console.log('Listed but never cited:', unused.join(' | '));
if (missing.length) { console.error('Cited but missing from the bibliography:', missing.join(' | ')); process.exit(1); }
console.log('Every citation matches a bibliography entry.');
