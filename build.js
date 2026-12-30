// Usage: node build.js [YYYY-MM-DD]
// The date is the day of submission; it defaults to today (UTC).
const version = 28;
const daysValid = 185;
const fileName =  `./release/draft-dejong-remotestorage-${version}.txt`;

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];
const format = d =>
  `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

const input = process.argv[2] ?? new Date().toISOString().slice(0, 10);
const submission = new Date(input);
// The round trip also rejects dates like 2026-02-30, which Date accepts.
if (!/^\d{4}-\d{2}-\d{2}$/.test(input) || isNaN(submission) ||
    submission.toISOString().slice(0, 10) !== input) {
  console.error(`Invalid date '${input}', expected YYYY-MM-DD`);
  process.exit(1);
}
const expiry = new Date(submission.getTime() + daysValid * 24 * 3600 * 1000);
const year = submission.getUTCFullYear();
const date = format(submission);
const expires = format(expiry);
const month = months[submission.getUTCMonth()];
// Right-align the dates in the page headers and on the first page.
const pageHeader = 'Internet-Draft              remoteStorage' +
  `${month} ${year}`.padStart(31);
const gap = ' '.repeat(70 - `Expires: ${expires}${date}`.length);

var fs = require('fs'),
  lines = fs.readFileSync('source.txt').toString().split('\n'),
  breaker1a = '\n\nde Jong                                                         [Page ',
  breaker1b = '\n\nde Jong                                                        [Page ',
  breaker2 = ']',
  breaker3 = '\n\f\n' + pageHeader + '\n\n',
  page = 1, line = 0;

let outStream = fs.createWriteStream(fileName);

while (line < lines.length) {
  lines[line] = lines[line].split('${EXPIRES}').join(expires);
  lines[line] = lines[line].split('${GAP}').join(gap);
  lines[line] = lines[line].split('${DATE}').join(date);
  lines[line] = lines[line].split('${YEAR}').join(year);
  lines[line] = lines[line].split('${VERSION}').join(version);
  outStream.write(lines[line] + '\n');
  if (lines[line].length > 72) {
    outStream.write('123456789012345678901234567890123456789012345678901234567890123456789012*****\n');
    break;
  }
  line++;
  if (line > 7 && line%43 === 7) {
    outStream.write((page < 10 ? breaker1a : breaker1b) + page + breaker2 + (line < lines.length ? breaker3 : '') +  '\n');
    page++;
  }
}
while (line%43 !== 7) {
  outStream.write('\n');
  line++;
}
outStream.write((page < 10 ? breaker1a : breaker1b) + page + breaker2 + (line < lines.length ? breaker3 : '') + '\n');
outStream.close();
