import { EDITION_YEAR, SITE_URL } from "../config";
import { Scripture } from "../types";

// A link that opens one person's verse:
//   /?nama=Budi+Santoso&tahun=2027&ayat=matius-6-22
// It names the verse instead of "option 2", because the order of someone's
// three can change when verses are added.

export const MAX_NAME_LENGTH = 60;

export type LinkedVerse = { name: string; scripture: Scripture };

export function cleanName(name: string): string {
  return name.trim().replace(/\s+/g, " ").slice(0, MAX_NAME_LENGTH).trim();
}

/** "Matius 6:22" becomes "matius-6-22". */
export function verseSlug(scripture: Scripture): string {
  return scripture.verse.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function verseQuery(name: string, scripture: Scripture): string {
  const params = new URLSearchParams({
    nama: name,
    tahun: String(EDITION_YEAR),
    ayat: verseSlug(scripture),
  });
  return `?${params}`;
}

export function verseUrl(name: string, scripture: Scripture): string {
  return `${SITE_URL}/${verseQuery(name, scripture)}`;
}

/** Returns null for a normal visit, a broken link or a link from another year. */
export function readVerseLink(search: string, scriptures: Scripture[]): LinkedVerse | null {
  const params = new URLSearchParams(search);
  const name = cleanName(params.get("nama") ?? "");
  const scripture = scriptures.find((item) => verseSlug(item) === params.get("ayat"));

  if (!name || !scripture || params.get("tahun") !== String(EDITION_YEAR)) return null;
  return { name, scripture };
}

/** Changes the address bar without reloading, so copying it also works. */
export function showInAddressBar(query: string): void {
  try {
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${query}`);
  } catch {
    // Some in-app browsers block this. The buttons still use the right link.
  }
}
