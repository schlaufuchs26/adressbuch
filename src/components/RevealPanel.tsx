import { flagEmoji, HINT_COST } from "../game/engine";
import type { Country, RoundResult } from "../types";

type Props = {
  country: Country;
  result: RoundResult;
  isLast: boolean;
  onNext: () => void;
};

export function RevealPanel({ country, result, isLast, onNext }: Props) {
  const { solved, attempts, hints, earned } = result;
  const tries = attempts + (solved ? 1 : 0);
  const hintNote =
    hints.length === 0
      ? "no hints"
      : `${hints.length} hint${hints.length === 1 ? "" : "s"} (-${hints.length * HINT_COST})`;

  return (
    <section className="reveal" aria-live="polite">
      <p className="kicker">{solved ? "Solved" : "Out of tries"}</p>
      <h2 className="country-name">
        <span aria-hidden="true">{flagEmoji(country.code)}</span> {country.name}
      </h2>
      <p className="points-line">
        {solved
          ? `+${earned.toLocaleString("en-US")} points, try ${tries} of 3, ${hintNote}.`
          : `No points this round; the answer was ${country.name}.`}
      </p>
      <p className="format">{result.round.format}</p>
      <button type="button" className="primary big" onClick={onNext}>
        {isLast ? "See the result" : "Next round"}
      </button>
    </section>
  );
}
