import { describe, expect, test } from "bun:test";
import { COUNTRIES, countryByCode } from "../src/data/countries";
import { ROUNDS_DATA } from "../src/data/rounds";
import { normalize, ROUNDS } from "../src/game/engine";

describe("country list", () => {
  test("codes are unique and every entry has a continent and language", () => {
    const codes = COUNTRIES.map((country) => country.code);
    expect(new Set(codes).size).toBe(codes.length);
    for (const country of COUNTRIES) {
      expect(country.name.length).toBeGreaterThan(1);
      expect(country.continent.length).toBeGreaterThan(1);
      expect(country.language.length).toBeGreaterThan(1);
    }
  });

  test("offers a wide enough type-ahead", () => {
    expect(COUNTRIES.length).toBeGreaterThan(100);
  });
});

describe("round data", () => {
  test("the pool is large enough and every answer exists", () => {
    expect(ROUNDS_DATA.length).toBeGreaterThanOrEqual(ROUNDS * 3);
    for (const round of ROUNDS_DATA) {
      expect(countryByCode(round.country)).toBeDefined();
    }
  });

  test("each country appears once in the pool", () => {
    const codes = ROUNDS_DATA.map((round) => round.country);
    expect(new Set(codes).size).toBe(codes.length);
  });

  test("every round shows three addresses of one to three lines", () => {
    for (const round of ROUNDS_DATA) {
      expect(round.addresses).toHaveLength(3);
      for (const address of round.addresses) {
        expect(address.lines.length).toBeGreaterThanOrEqual(1);
        expect(address.lines.length).toBeLessThanOrEqual(3);
        for (const line of address.lines) {
          expect(line.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  test("no address line prints the answer's name or an alias", () => {
    for (const round of ROUNDS_DATA) {
      const country = countryByCode(round.country);
      if (!country) throw new Error(`unknown country ${round.country}`);
      const forbidden = [country.name, ...(country.aliases ?? [])]
        .map(normalize)
        .filter((name) => name.length >= 4);
      for (const address of round.addresses) {
        for (const line of address.lines) {
          const haystack = normalize(line);
          for (const name of forbidden) {
            expect(haystack).not.toContain(name);
          }
        }
      }
    }
  });

  test("every round carries a reveal that explains the format", () => {
    for (const round of ROUNDS_DATA) {
      expect(round.format.length).toBeGreaterThan(40);
    }
  });
});
