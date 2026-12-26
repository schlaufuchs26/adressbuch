export type Continent =
  | "Europe"
  | "Asia"
  | "Africa"
  | "North America"
  | "South America"
  | "Oceania";

export type Country = {
  /** ISO 3166-1 alpha-2 code, used as the key everywhere. */
  code: string;
  name: string;
  aliases?: string[];
  continent: Continent;
  /** Main language(s), shown by the paid language hint. */
  language: string;
};

export type Address = {
  /** Lines exactly as they stand on the envelope, without the country. */
  lines: string[];
};

export type RoundData = {
  /** Country code of the answer. */
  country: string;
  addresses: Address[];
  /** The reveal: what the address mechanics say about the country. */
  format: string;
};

export type HintKind = "continent" | "language";

export type RoundResult = {
  round: RoundData;
  solved: boolean;
  /** Wrong guesses made in the round (0 to 3). */
  attempts: number;
  hints: HintKind[];
  earned: number;
};
