// Builds public/_redirects (Cloudflare _redirects format) from redirects.csv.
// Each exact rule is written with and without its trailing slash. Exact rules
// come first, wildcard rules last, so the specific mapping always wins.
import { readFileSync, writeFileSync } from 'node:fs';

const rows = readFileSync(new URL('../redirects.csv', import.meta.url), 'utf8')
  .trim().split('\n').slice(1).map((l) => l.split(','));
const exact = [];
const wild = [];
const seen = new Set();
for (const [from, to] of rows) {
  if (!from?.startsWith('/') || !to?.startsWith('/')) throw new Error(`Bad redirect row: ${from},${to}`);
  if (seen.has(from)) throw new Error(`Duplicate redirect source: ${from}`);
  seen.add(from);
  if (from.includes('*')) { wild.push(`${from} ${to} 301`); continue; }
  exact.push(`${from} ${to} 301`);
  if (from.endsWith('/') && from.length > 1) exact.push(`${from.slice(0, -1)} ${to} 301`);
}
writeFileSync(new URL('../public/_redirects', import.meta.url), [...exact, ...wild].join('\n') + '\n');
console.log(`_redirects: ${exact.length} exact + ${wild.length} wildcard rules`);
