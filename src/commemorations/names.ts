// Names of the saints and feasts of a day. orthocal.info publishes them in English only; Turkish
// has a bundled translation (data/names-tr.json: English name -> Turkish), written for this app.
// A name without a translation is shown as published.

import type { Language } from '../i18n';

type NameMap = Record<string, string>;

let turkish: NameMap | null = null;

function turkishNames(): NameMap {
  turkish ??= require('./data/names-tr.json') as NameMap;
  return turkish;
}

/** The name in the app language, or as published when there is no translation. */
export function saintName(name: string, language: Language): string {
  if (language !== 'tr') return name;
  return turkishNames()[name] ?? name;
}

/** True when some of these names are still shown in English, so the screen should say so. */
export function hasEnglishNames(names: readonly string[], language: Language): boolean {
  if (language === 'en') return false;
  if (language !== 'tr') return true;
  const map = turkishNames();
  return names.some((name) => map[name] === undefined);
}
