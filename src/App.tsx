import { useState } from "react";
import { AddressCard } from "./components/AddressCard";
import { RevealPanel } from "./components/RevealPanel";
import { RoundView } from "./components/RoundView";
import { StartScreen } from "./components/StartScreen";
import { Summary } from "./components/Summary";
import { COUNTRIES, countryByCode } from "./data/countries";
import { ROUNDS_DATA } from "./data/rounds";
import {
  findCountry,
  hintValue,
  MAX_ATTEMPTS,
  MAX_HINTS,
  mulberry32,
  pickRounds,
  pointsFor,
  ROUNDS,
  totalScore,
} from "./game/engine";
import type { HintKind, RoundData, RoundResult } from "./types";

type Phase = "start" | "playing" | "reveal" | "summary";

export function App({ seed }: { seed?: number } = {}) {
  const [phase, setPhase] = useState<Phase>("start");
  const [rounds, setRounds] = useState<RoundData[]>([]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [results, setResults] = useState<RoundResult[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [hints, setHints] = useState<HintKind[]>([]);
  const [wrongGuesses, setWrongGuesses] = useState<string[]>([]);
  const [notice, setNotice] = useState<string | null>(null);

  const score = totalScore(results);
  const round = rounds[roundIndex];
  const country = round ? countryByCode(round.country) : undefined;
  const lastResult = results[results.length - 1];

  function resetRound() {
    setAttempts(0);
    setHints([]);
    setWrongGuesses([]);
    setNotice(null);
  }

  function startGame() {
    const picked = pickRounds(
      ROUNDS_DATA,
      ROUNDS,
      mulberry32(seed ?? Date.now()),
    );
    setRounds(picked);
    setRoundIndex(0);
    setResults([]);
    resetRound();
    setPhase("playing");
  }

  function finishRound(solved: boolean, usedAttempts: number) {
    if (!round) return;
    const earned = solved ? pointsFor(usedAttempts + 1, hints.length) : 0;
    setResults((current) => [
      ...current,
      { round, solved, attempts: usedAttempts, hints, earned },
    ]);
    setNotice(null);
    setPhase("reveal");
  }

  function handleGuess(text: string) {
    if (!round) return;
    const guessed = findCountry(text, COUNTRIES);
    if (!guessed) {
      setNotice("Pick a country from the list.");
      return;
    }
    if (guessed.code === round.country) {
      finishRound(true, attempts);
      return;
    }
    const next = attempts + 1;
    setWrongGuesses((current) => [...current, guessed.name]);
    setAttempts(next);
    setNotice(null);
    if (next >= MAX_ATTEMPTS) finishRound(false, next);
  }

  function handleHint(kind: HintKind) {
    if (hints.includes(kind) || hints.length >= MAX_HINTS) return;
    setHints((current) => [...current, kind]);
  }

  function nextRound() {
    if (roundIndex + 1 < rounds.length) {
      setRoundIndex(roundIndex + 1);
      resetRound();
      setPhase("playing");
      return;
    }
    setPhase("summary");
  }

  if (phase === "start") {
    return (
      <div className="app">
        <StartScreen onStart={startGame} />
      </div>
    );
  }

  if (phase === "summary") {
    return (
      <div className="app">
        <Summary results={results} onRestart={startGame} />
      </div>
    );
  }

  if (!round || !country) {
    return (
      <div className="app">
        <StartScreen onStart={startGame} />
      </div>
    );
  }

  if (phase === "reveal" && lastResult) {
    return (
      <div className="app">
        <main className="screen round-screen">
          <header className="topbar">
            <span className="kicker">
              Round {roundIndex + 1} of {rounds.length}
            </span>
            <span className="score">{score.toLocaleString("en-US")} pts</span>
          </header>
          <div className="addresses">
            {round.addresses.map((address) => (
              <AddressCard address={address} key={address.lines.join("\n")} />
            ))}
          </div>
          <RevealPanel
            country={country}
            result={lastResult}
            isLast={roundIndex + 1 >= rounds.length}
            onNext={nextRound}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <RoundView
        roundNumber={roundIndex + 1}
        totalRounds={rounds.length}
        score={score}
        addresses={round.addresses}
        attempts={attempts}
        hints={hints}
        hintValues={{
          continent: hintValue("continent", country),
          language: hintValue("language", country),
        }}
        wrongGuesses={wrongGuesses}
        notice={notice}
        onSubmit={handleGuess}
        onHint={handleHint}
      />
    </div>
  );
}
