import { HINTS, MAX_ATTEMPTS, MAX_HINTS } from "../game/engine";
import type { Address, HintKind } from "../types";
import { AddressCard } from "./AddressCard";
import { CountryInput } from "./CountryInput";

type Props = {
  roundNumber: number;
  totalRounds: number;
  score: number;
  addresses: Address[];
  attempts: number;
  hints: HintKind[];
  hintValues: Record<HintKind, string>;
  wrongGuesses: string[];
  notice: string | null;
  onSubmit: (text: string) => void;
  onHint: (kind: HintKind) => void;
};

export function RoundView({
  roundNumber,
  totalRounds,
  score,
  addresses,
  attempts,
  hints,
  hintValues,
  wrongGuesses,
  notice,
  onSubmit,
  onHint,
}: Props) {
  const lastWrong = wrongGuesses[wrongGuesses.length - 1];
  const triesLeft = MAX_ATTEMPTS - attempts;

  return (
    <main className="screen round-screen">
      <header className="topbar">
        <span className="kicker">
          Round {roundNumber} of {totalRounds}
        </span>
        <span className="score">{score.toLocaleString("en-US")} pts</span>
      </header>

      <div className="addresses">
        {addresses.map((address) => (
          <AddressCard address={address} key={address.lines.join("\n")} />
        ))}
      </div>

      <div className="hints">
        {HINTS.map(({ kind, label }) => {
          const used = hints.includes(kind);
          return used ? (
            <span className="hint-chip" key={kind}>
              {label}: <strong>{hintValues[kind]}</strong>
            </span>
          ) : (
            <button
              type="button"
              className="hint-button"
              key={kind}
              disabled={hints.length >= MAX_HINTS}
              onClick={() => onHint(kind)}
            >
              {label} <span className="cost">-120</span>
            </button>
          );
        })}
      </div>

      <CountryInput onSubmit={onSubmit} />

      <div className="feedback" aria-live="polite">
        {notice && <p className="notice">{notice}</p>}
        {lastWrong && !notice && (
          <p className="notice">
            Not {lastWrong}.{" "}
            {triesLeft === 1 ? "One try left." : `${triesLeft} tries left.`}
          </p>
        )}
        {wrongGuesses.length === 0 && !notice && (
          <p className="quiet">Three tries: 1000, 600 and 300 points.</p>
        )}
      </div>
    </main>
  );
}
