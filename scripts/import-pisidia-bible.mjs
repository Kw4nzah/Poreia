// Builds src/commemorations/data/text-tr.json (New Testament verses in Turkish) from the data file
// of the prayer book of the Holy Metropolis of Pisidia (https://prayer.pisidia.church/, tr.txt),
// used with the Metropolis's written permission. Same shape as text-en.json / text-ru.json:
// { BOOK: { chapter: { verse: text } } }. Verses the file leaves out are stored as '' so a reading
// that spans them still opens.
// Run: node scripts/import-pisidia-bible.mjs <path-to-tr.txt>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const input = process.argv[2];
if (!input) throw new Error('usage: node scripts/import-pisidia-bible.mjs <tr.txt>');

const CODES = {
  'Matthew': 'MAT', 'Mark': 'MRK', 'Luke': 'LUK', 'John': 'JHN', 'Acts of the apostles': 'ACT',
  'James': 'JAS', 'I Peter': '1PE', 'II Peter': '2PE', 'I John': '1JN', 'II John': '2JN',
  'III John': '3JN', 'Jude': 'JUD', 'Romans': 'ROM', 'I Corinthians': '1CO', 'II Corinthians': '2CO',
  'Galatians': 'GAL', 'Ephesians': 'EPH', 'Philippians': 'PHP', 'Colossians': 'COL',
  'I Thessalonians': '1TH', 'II Thessalonians': '2TH', 'I Timothy': '1TI', 'II Timothy': '2TI',
  'Titus': 'TIT', 'Philemon': 'PHM', 'Hebrews': 'HEB', 'Revelation': 'REV',
};

const out = {};
let code = null;
let chapter = null;
let verse = null;
for (const raw of fs.readFileSync(input, 'utf8').split('\n')) {
  const line = raw.replace(/\r$/, '').trim();
  if (line.startsWith('BOOK ')) {
    code = CODES[line.slice(5).trim()] ?? null;
    chapter = verse = null;
    if (code) out[code] = {};
  } else if (!code || !line || line.startsWith('#') || line.startsWith('|')) {
    continue;
  } else if (line.startsWith('CHAPTER ')) {
    chapter = Number(line.slice(8));
    out[code][chapter] = {};
    verse = null;
  } else {
    const m = /^(\d+)\s+(.+)$/.exec(line);
    if (m && chapter !== null) {
      verse = Number(m[1]);
      out[code][chapter][verse] = m[2].trim();
    } else if (verse !== null) {
      out[code][chapter][verse] += ` ${line}`;
    }
  }
}
for (const chapters of Object.values(out)) {
  for (const verses of Object.values(chapters)) {
    const last = Math.max(...Object.keys(verses).map(Number));
    for (let v = 1; v <= last; v++) verses[v] ??= '';
  }
}
const missing = Object.values(CODES).filter((c) => !out[c]);
if (missing.length) throw new Error(`books missing: ${missing.join(', ')}`);
const file = path.join(root, 'src', 'commemorations', 'data', 'text-tr.json');
fs.writeFileSync(file, JSON.stringify(out), 'utf8');
console.log(Object.keys(out).length, 'books', (fs.statSync(file).size / 1024).toFixed(0), 'KiB');
