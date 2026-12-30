import { EDITION_YEAR } from "../config";
import { normalizeName } from "./index";

// Storage can be blocked (private mode, some in-app browsers). The site still
// works then, it just doesn't remember the choice.

function storageKey(name: string): string {
  return `ayat-emas-${EDITION_YEAR}:${normalizeName(name)}`;
}

export function loadChoice(name: string): string | null {
  try {
    return window.localStorage.getItem(storageKey(name));
  } catch {
    return null;
  }
}

export function saveChoice(name: string, verse: string): void {
  try {
    window.localStorage.setItem(storageKey(name), verse);
  } catch {
    // Not remembered, nothing else to do.
  }
}
