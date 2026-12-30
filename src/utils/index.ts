import { Scripture } from "../types";

/** "  BUDI   Santoso " and "budi santoso" are the same person. */
export function normalizeName(name: string): string {
  return name.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
}

/** cyrb53: a small string hash with 53 well-mixed bits. */
function hashString(s: string): number {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;

  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    a = Math.imul(a ^ code, 2654435761);
    b = Math.imul(b ^ code, 1597334677);
  }

  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);

  return 4294967296 * (2097151 & b) + (a >>> 0);
}

/**
 * Picks `count` different verses that are always the same for a name and year.
 *
 * Every verse gets a score from name + year + reference, and the highest
 * scores win. Reordering verses changes nothing. Adding verses mid-year changes
 * the options of about 2% of people per verse (10 verses: about 20%), so add
 * them before the edition goes live.
 */
export function pickScriptures(
  scriptures: Scripture[],
  name: string,
  year: number,
  count: number
): Scripture[] {
  const key = `${normalizeName(name)}|${year}`;

  return scriptures
    .map((scripture) => ({
      scripture,
      score: hashString(`${key}|${scripture.verse}`),
    }))
    .sort((x, y) => y.score - x.score)
    .slice(0, count)
    .map((item) => item.scripture);
}
