import type { Country, HintKind, RoundResult } from "../types";

export const ROUNDS = 8;
export const MAX_ATTEMPTS = 3;
export const MAX_HINTS = 2;
export const HINT_COST = 120;
export const MAX_PER_ROUND = 1000;
const BASE_POINTS = [1000, 600, 300] as const;

export const HINTS: { kind: HintKind; label: string }[] = [
  { kind: "continent", label: "Continent" },
  { kind: "language", label: "Languages" },
];

/** Lowercase, no accents, single spaces: "Türkiye" and "turkiye" match. */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function namesOf(country: Country): string[] {
  return [country.name, ...(country.aliases ?? [])].map(normalize);
}

/** Exact match against a country's name or one of its aliases. */
export function findCountry(
  input: string,
  countries: Country[],
): Country | null {
  const query = normalize(input);
  if (!query) return null;
  for (const country of countries) {
    if (namesOf(country).includes(query)) return country;
  }
  return null;
}

/** Type-ahead: prefix matches first, then names that contain the query. */
export function suggestions(
  input: string,
  countries: Country[],
  limit = 6,
): Country[] {
  const query = normalize(input);
  if (!query) return [];
  const starts: Country[] = [];
  const contains: Country[] = [];
  for (const country of countries) {
    const names = namesOf(country);
    if (names.some((name) => name.startsWith(query))) starts.push(country);
    else if (names.some((name) => name.includes(query))) contains.push(country);
  }
  return [...starts, ...contains].slice(0, limit);
}

/** 1000 for the first try, then 600 and 300; every hint costs 120. */
export function pointsFor(attemptNumber: number, hintsUsed: number): number {
  const base = BASE_POINTS[attemptNumber - 1] ?? 0;
  return Math.max(0, base - hintsUsed * HINT_COST);
}

export function hintValue(kind: HintKind, country: Country): string {
  return kind === "continent" ? country.continent : country.language;
}

/** Deterministic PRNG, so a run can be replayed from its seed (and tested). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Samples `count` distinct items, in random order. */
export function pickRounds<T>(
  pool: T[],
  count: number,
  rng: () => number,
): T[] {
  const rest = [...pool];
  const picked: T[] = [];
  while (picked.length < count && rest.length > 0) {
    const index = Math.floor(rng() * rest.length);
    const [item] = rest.splice(index, 1);
    if (item !== undefined) picked.push(item);
  }
  return picked;
}

export function totalScore(results: RoundResult[]): number {
  return results.reduce((sum, result) => sum + result.earned, 0);
}

export function flagEmoji(code: string): string {
  return [...code.toUpperCase()]
    .map((letter) => String.fromCodePoint(127_397 + letter.charCodeAt(0)))
    .join("");
}
