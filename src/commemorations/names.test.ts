import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { hasEnglishNames, saintName } from './names';

const dataDir = path.join(__dirname, 'data');
const published = new Set<string>();
for (const file of fs.readdirSync(dataDir).filter((f) => /^(gregorian|julian)-\d+\.json$/.test(f))) {
  const year = JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8')) as Record<string, { n: string[] }>;
  for (const day of Object.values(year)) for (const name of day.n) published.add(name);
}
const turkish = JSON.parse(fs.readFileSync(path.join(dataDir, 'names-tr.json'), 'utf8')) as Record<string, string>;

describe('Turkish names of saints and feasts', () => {
  it('covers every published name, and only those', () => {
    expect([...published].filter((name) => !turkish[name])).toEqual([]);
    expect(Object.keys(turkish).filter((name) => !published.has(name))).toEqual([]);
  });

  it('has a plain Turkish text for each name, with no Latin-only copy of the English', () => {
    for (const [english, tr] of Object.entries(turkish)) {
      expect(tr.trim(), english).not.toBe('');
      expect(tr, english).not.toMatch(/[Ͱ-ϿЀ-ӿ]/);
    }
  });

  it('translates in Turkish and leaves other languages as published', () => {
    expect(saintName('Martyr Tryphon', 'tr')).toBe('Şehit Tryphon');
    expect(saintName('Martyr Tryphon', 'en')).toBe('Martyr Tryphon');
    expect(saintName('Martyr Tryphon', 'ru')).toBe('Martyr Tryphon');
    expect(saintName('A name nobody translated', 'tr')).toBe('A name nobody translated');
  });

  it('only says "names are in English" when some name still is', () => {
    expect(hasEnglishNames(['Martyr Tryphon'], 'tr')).toBe(false);
    expect(hasEnglishNames(['Martyr Tryphon', 'A name nobody translated'], 'tr')).toBe(true);
    expect(hasEnglishNames(['Martyr Tryphon'], 'ru')).toBe(true);
    expect(hasEnglishNames(['Martyr Tryphon'], 'en')).toBe(false);
  });
});
