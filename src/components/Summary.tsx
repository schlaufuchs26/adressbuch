import { countryByCode } from "../data/countries";
import { flagEmoji, MAX_PER_ROUND, totalScore } from "../game/engine";
import type { RoundResult } from "../types";

type Props = {
  results: RoundResult[];
  onRestart: () => void;
};

function verdict(score: number, max: number): string {
  const share = max > 0 ? score / max : 0;
  if (share >= 0.85) return "Every postcode fell into place.";
  if (share >= 0.65) return "A sharp eye for envelopes.";
  if (share >= 0.45) return "Half the world sorted, the rest learned.";
  return "The postcodes will look familiar next time.";
}

export function Summary({ results, onRestart }: Props) {
  const score = totalScore(results);
  const max = results.length * MAX_PER_ROUND;

  return (
    <main className="screen summary">
      <p className="kicker">Adressbuch</p>
      <h1>
        {score.toLocaleString("en-US")} / {max.toLocaleString("en-US")} points
      </h1>
      <p className="lede">{verdict(score, max)}</p>
      <ol className="result-list">
        {results.map((result, index) => {
          const country = countryByCode(result.round.country);
          return (
            <li className="result-row" key={result.round.country}>
              <span className="result-index">{index + 1}</span>
              <span className="result-country">
                <span aria-hidden="true">
                  {flagEmoji(result.round.country)}
                </span>{" "}
                {country?.name ?? result.round.country}
              </span>
              <span className="result-points">
                {result.solved ? `${result.earned} pts` : "0 pts"}
              </span>
            </li>
          );
        })}
      </ol>
      <button type="button" className="primary big" onClick={onRestart}>
        Play again
      </button>
    </main>
  );
}
