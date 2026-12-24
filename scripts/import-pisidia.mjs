// Converts the Turkish prayer book of the Holy Metropolis of Pisidia (https://prayer.pisidia.church/,
// data file tr.txt) into assets/liturgy/<id>.tr.ltxt. Used with the written permission of the
// Metropolis. Run: node scripts/import-pisidia.mjs <path-to-tr.txt> [outDir]
// Prayer books only (the Bible part of the file is not imported).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const input = process.argv[2];
const outDir = process.argv[3] ?? path.join(root, 'assets', 'liturgy');
// The Holy Liturgy is only staged (for comparison with the Turkish text already shipped).
const stageDir = process.argv[4];
if (!input) throw new Error('usage: node scripts/import-pisidia.mjs <tr.txt> [outDir]');

// BOOK title in the data file -> service id.
const BOOKS = {
  'Vespers': 'posledovanie-vecherni',
  'Matins': 'posledovanie-utreni',
  'Morning Prayer': 'pisidia-morning-prayer',
  'Evening Prayer': 'pisidia-evening-prayer',
  'Midnight Prayer': 'pisidia-midnight-prayer',
  'Communion Prayer At Home': 'pisidia-communion-home',
  'Communion Prayer At Church': 'pisidia-communion-church',
  'Prayer of Thanksgiving': 'pisidia-thanksgiving',
  // Written to chrysostom.pisidia.tr.ltxt for comparison only (see main()).
  'Holy Liturgy': 'chrysostom',
};

const SOURCE = {
  tr: 'Türkçe metin: Kutsal Pisidia Metropolisi, “İbâdetnâme” (prayer.pisidia.church); Metropolisin yazılı izniyle kullanılmaktadır. Kaynak: https://pisidia.church/. İstek üzerine kaldırılır.',
  en: 'Turkish text: Holy Metropolis of Pisidia, “İbâdetnâme” prayer book (prayer.pisidia.church), used with the Metropolis’s written permission. Source: https://pisidia.church/. Removed on request.',
  ru: 'Турецкий текст: Святая Митрополия Писидии, молитвослов «İbâdetnâme» (prayer.pisidia.church), используется с письменного разрешения Митрополии. Источник: https://pisidia.church/. Будет удалён по просьбе.',
};

// Greek capitals that stand in for Latin ones inside Turkish words in the source file.
const LOOKALIKE = { Α: 'A', Β: 'B', Ε: 'E', Η: 'H', Ι: 'I', Κ: 'K', Ν: 'N', Υ: 'Y', Χ: 'X' };

function clean(text) {
  return text
    .replace(/[ΑΒΕΗΙΚΝΥΧ]/g, (c) => LOOKALIKE[c])
    .replace(/<(\([^>]*\))>/g, '$1') // <(3 defa)> -> (3 defa)
    .replace(/<([^<>]*)>/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function speakerOf(label) {
  const l = label.toLowerCase();
  if (l.startsWith('diyakos')) return 'deacon';
  if (l.startsWith('rûhânî') || l.includes('sesle') || l.includes('sekle') || l.startsWith('halka') || l.startsWith('ve şöyle')) return 'priest';
  if (l.startsWith('koro')) return 'choir';
  if (l.startsWith('okuyucu') || l.startsWith('ayet') || l.includes('kathisma')) return 'reader';
  return null;
}

/** Plain speaker names are dropped; a longer label ("Rûhânî halkı mübârek kılarak") stays as a lead-in. */
function leadIn(label) {
  return /^(Diyakos|Rûhânî|Koro|Okuyucu|Ayet)( \d)?$/.test(label) || /sesle|sekle/i.test(label) ? '' : `(${clean(label)}) `;
}

function convert(lines, prefix, withSections) {
  const blocks = [];
  let last = 'reader';
  let section = withSections ? 'catechumens' : 'service';
  const push = (who, text) => {
    if (!text) return;
    blocks.push({ id: `${prefix}-${String(blocks.length + 1).padStart(4, '0')}`, section, who, text });
  };
  for (const raw of lines) {
    const line = raw.replace(/\r$/, '').trim();
    if (!line) continue;
    if (line.startsWith('|') || line.startsWith('#')) {
      const text = clean(line.slice(1));
      if (withSections && line.startsWith('|')) {
        if (/^ÎMANLILAR İÇİN NİYÂZLAR/.test(text)) section = 'faithful';
      }
      push('rubric', text);
      continue;
    }
    const m = /^<([^<>]*?):>\s*(.*)$/.exec(line);
    if (m) {
      const who = speakerOf(m[1]);
      if (who) last = who;
      push(who ?? last, leadIn(m[1]) + clean(m[2]));
      continue;
    }
    push(last, clean(line));
  }
  return blocks;
}

function main() {
  const text = fs.readFileSync(input, 'utf8');
  const books = new Map();
  let current = null;
  for (const line of text.split('\n')) {
    if (line.startsWith('BOOK ')) {
      current = line.slice(5).trim();
      books.set(current, []);
    } else if (current) books.get(current).push(line);
  }
  fs.mkdirSync(outDir, { recursive: true });
  for (const [title, id] of Object.entries(BOOKS)) {
    const lines = books.get(title);
    if (!lines) throw new Error(`missing book: ${title}`);
    const isLiturgy = title === 'Holy Liturgy';
    if (isLiturgy && !stageDir) continue;
    const blocks = convert(lines, 'tr-p', isLiturgy);
    const header =
      `Prayer book, Turkish text (${id}). Source: Holy Metropolis of Pisidia, "Prayer book" (İbâdetnâme),\r\n` +
      `  https://prayer.pisidia.church/ (data file "${title}"); organisation: https://pisidia.church/.\r\n` +
      `  Used with the written permission of the Metropolis; remove on request. Generated by\r\n` +
      `  scripts/import-pisidia.mjs: speaker labels become speakers, "| ..." and "# ..." lines become\r\n` +
      `  rubric blocks, <...> markup is removed, Greek lookalike capitals inside Turkish words are\r\n` +
      `  replaced by Latin ones; nothing else changed.\r\n`;
    const file = isLiturgy ? 'chrysostom.pisidia.tr.ltxt' : `${id}.tr.ltxt`;
    const dir = isLiturgy ? stageDir : outDir;
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, file), JSON.stringify({ header, blocks, source: SOURCE }), 'utf8');
    console.log(file, blocks.length, 'blocks');
  }
}

main();
