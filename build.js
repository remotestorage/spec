// Usage: node build.js [YYYY-MM-DD]
// The date is the day of submission; it defaults to today (UTC).
const version = 28;

const fs = require('fs');
const { spawnSync } = require('child_process');

const input = process.argv[2] ?? new Date().toISOString().slice(0, 10);
const submission = new Date(input);
// The round trip also rejects dates like 2026-02-30, which Date accepts.
if (!/^\d{4}-\d{2}-\d{2}$/.test(input) || isNaN(submission) ||
    submission.toISOString().slice(0, 10) !== input) {
  console.error(`Invalid date '${input}', expected YYYY-MM-DD`);
  process.exit(1);
}

const [year, month, day] = input.split('-');
const values = { VERSION: version, YEAR: year, MONTH: month, DAY: day };
const baseName = `release/draft-dejong-remotestorage-${version}`;

const xml = fs.readFileSync('source.xml', 'utf8')
  .replace(/\$\{(VERSION|YEAR|MONTH|DAY)\}/g, (_, name) => values[name])
  .replace(/<!-- build\.js .*? -->\n/, '');
fs.writeFileSync(`${baseName}.xml`, xml);

// xml2rfc adds the expiry date, the table of contents and the boilerplate.
const result = spawnSync('xml2rfc',
  ['--text', `${baseName}.xml`, '--out', `${baseName}.txt`],
  { stdio: 'inherit' });
if (result.error) {
  console.error(`Could not run xml2rfc (${result.error.message}), see README.md`);
}
process.exit(result.status ?? 1);
