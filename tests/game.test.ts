import { describe, expect, test } from "bun:test";
import { COUNTRIES, countryByCode } from "../src/data/countries";
import { ROUNDS_DATA } from "../src/data/rounds";
import {
  findCountry,
  flagEmoji,
  HINT_COST,
  hintValue,
  MAX_ATTEMPTS,
  MAX_HINTS,
  MAX_PER_ROUND,
  mulberry32,
  normalize,
  pickRounds,
  pointsFor,
  ROUNDS,
  suggestions,
  totalScore,
} from "../src/game/engine";
import type { RoundResult } from "../src/types";

describe("normalize and findCountry", () => {
  test("strips accents and punctuation", () => {
    expect(normalize("Türkiye")).toBe("turkiye");
    expect(normalize("  Côte d'Ivoire ")).toBe("cote d ivoire");
    expect(normalize("São Tomé and Príncipe")).toBe("sao tome and principe");
  });

  test("matches names and aliases", () => {
    expect(findCountry("germany", COUNTRIES)?.code).toBe("DE");
    expect(findCountry("GERMANY", COUNTRIES)?.code).toBe("DE");
    expect(findCountry("usa", COUNTRIES)?.code).toBe("US");
    expect(findCountry("United States of America", COUNTRIES)?.code).toBe("US");
    expect(findCountry("Holland", COUNTRIES)?.code).toBe("NL");
    expect(findCountry("Czech Republic", COUNTRIES)?.code).toBe("CZ");
    expect(findCountry("Türkiye", COUNTRIES)?.code).toBe("TR");
    expect(findCountry("Turkiye", COUNTRIES)?.code).toBe("TR");
    expect(findCountry("Côte d'Ivoire", COUNTRIES)?.code).toBe("CI");
  });

  test("returns null for text that is not a country", () => {
    expect(findCountry("", COUNTRIES)).toBeNull();
    expect(findCountry("   ", COUNTRIES)).toBeNull();
    expect(findCountry("Narnia", COUNTRIES)).toBeNull();
    expect(findCountry("Germ", COUNTRIES)).toBeNull();
  });
});

describe("suggestions", () => {
  test("offers prefix matches first", () => {
    const names = suggestions("ger", COUNTRIES).map((c) => c.name);
    expect(names[0]).toBe("Germany");
    expect(suggestions("king", COUNTRIES).map((c) => c.name)).toContain(
      "United Kingdom",
    );
  });

  test("returns nothing for an empty query and respects the limit", () => {
    expect(suggestions("", COUNTRIES)).toEqual([]);
    expect(suggestions("a", COUNTRIES, 4).length).toBeLessThanOrEqual(4);
  });
});

describe("pointsFor", () => {
  test("pays 1000, 600 and 300 by try and charges 120 per hint", () => {
    expect(pointsFor(1, 0)).toBe(1000);
    expect(pointsFor(2, 0)).toBe(600);
    expect(pointsFor(3, 0)).toBe(300);
    expect(pointsFor(1, 1)).toBe(1000 - HINT_COST);
    expect(pointsFor(1, 2)).toBe(1000 - 2 * HINT_COST);
    expect(pointsFor(3, 2)).toBe(300 - 2 * HINT_COST);
    expect(pointsFor(1, 10)).toBe(0);
    expect(pointsFor(4, 0)).toBe(0);
  });

  test("limits", () => {
    expect(MAX_ATTEMPTS).toBe(3);
    expect(MAX_HINTS).toBe(2);
    expect(MAX_PER_ROUND).toBe(1000);
    expect(ROUNDS).toBe(8);
  });
});

describe("pickRounds and mulberry32", () => {
  test("is deterministic for a seed and picks distinct rounds", () => {
    const a = pickRounds(ROUNDS_DATA, ROUNDS, mulberry32(7));
    const b = pickRounds(ROUNDS_DATA, ROUNDS, mulberry32(7));
    expect(a).toEqual(b);
    expect(a).toHaveLength(ROUNDS);
    expect(new Set(a.map((round) => round.country)).size).toBe(ROUNDS);
  });

  test("never picks more than the pool holds", () => {
    const pool = ROUNDS_DATA.slice(0, 3);
    expect(pickRounds(pool, 8, mulberry32(1))).toHaveLength(3);
  });
});

describe("misc helpers", () => {
  test("totalScore adds the earned points", () => {
    const results = [
      { earned: 880 },
      { earned: 0 },
      { earned: 600 },
    ] as RoundResult[];
    expect(totalScore(results)).toBe(1480);
  });

  test("flagEmoji builds the regional indicator pair", () => {
    expect(flagEmoji("de")).toBe("🇩🇪");
  });

  test("hintValue reads continent and language", () => {
    const japan = countryByCode("JP");
    if (!japan) throw new Error("JP missing");
    expect(hintValue("continent", japan)).toBe("Asia");
    expect(hintValue("language", japan)).toBe("Japanese");
  });
});
