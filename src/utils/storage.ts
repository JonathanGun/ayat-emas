import { EDITION_YEAR } from "../config";
import { normalizeName } from "./index";

// Storage can be blocked (private mode, some in-app browsers). The site still
// works then, it just doesn't remember the choice.

function storageKey(kind: "ayat-emas" | "pokok-doa", name: string): string {
  return `${kind}-${EDITION_YEAR}:${normalizeName(name)}`;
}

function load(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Returns false when this browser can't remember it. */
function save(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function loadChoice(name: string): string | null {
  return load(storageKey("ayat-emas", name));
}

export function saveChoice(name: string, verse: string): void {
  save(storageKey("ayat-emas", name), verse);
}

export function loadPrayers(name: string): string[] {
  try {
    const saved = JSON.parse(load(storageKey("pokok-doa", name)) ?? "[]");
    return Array.isArray(saved) ? saved.map(String) : [];
  } catch {
    return [];
  }
}

export function savePrayers(name: string, prayers: string[]): boolean {
  return save(storageKey("pokok-doa", name), JSON.stringify(prayers));
}
