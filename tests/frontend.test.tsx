import { describe, expect, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import { App } from "../frontend";
import { countryByCode } from "../src/data/countries";
import { ROUNDS_DATA } from "../src/data/rounds";
import { mulberry32, pickRounds, ROUNDS } from "../src/game/engine";

const SEED = 1;

function answerFor(seed: number, index: number) {
  const picked = pickRounds(ROUNDS_DATA, ROUNDS, mulberry32(seed));
  const round = picked[index];
  if (!round) throw new Error(`no round ${index}`);
  const country = countryByCode(round.country);
  if (!country) throw new Error(`no country ${round.country}`);
  return {
    name: country.name,
    continent: country.continent,
    language: country.language,
  };
}

function start(seed = SEED) {
  render(<App seed={seed} />);
  fireEvent.click(
    screen.getByRole("button", { name: "Open the address book" }),
  );
}

function field(): HTMLInputElement {
  return screen.getByLabelText("Country") as HTMLInputElement;
}

function submitGuess(text: string) {
  const input = field();
  fireEvent.change(input, { target: { value: text } });
  const form = input.closest("form");
  if (!form) throw new Error("input is not in a form");
  fireEvent.submit(form);
}

function wrongName(answer: string): string {
  return answer === "Germany" ? "France" : "Germany";
}

describe("Adressbuch app", () => {
  test("starts on the intro and opens round one", () => {
    render(<App seed={SEED} />);
    expect(
      screen.getByRole("heading", { name: "Three addresses, one country" }),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: "Open the address book" }),
    );
    expect(screen.getByText("Round 1 of 8")).toBeInTheDocument();
    expect(document.querySelectorAll(".address-card")).toHaveLength(3);
    expect(field()).toBeInTheDocument();
  });

  test("rejects text that is not a country without spending a try", () => {
    start();
    submitGuess("Narnia");
    expect(
      screen.getByText("Pick a country from the list."),
    ).toBeInTheDocument();
    expect(screen.getByText("Round 1 of 8")).toBeInTheDocument();
  });

  test("a wrong guess names the country and a second-try solve pays 600", () => {
    start();
    const answer = answerFor(SEED, 0);
    const wrong = wrongName(answer.name);
    submitGuess(wrong);
    expect(screen.getByText(`Not ${wrong}. 2 tries left.`)).toBeInTheDocument();
    submitGuess(answer.name);
    expect(screen.getByText("Solved")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: new RegExp(answer.name) }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("+600 points, try 2 of 3, no hints."),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next round" }));
    expect(screen.getByText("Round 2 of 8")).toBeInTheDocument();
  });

  test("hints reveal continent and language and cost 120 each", () => {
    start();
    const answer = answerFor(SEED, 0);
    fireEvent.click(screen.getByRole("button", { name: /Continent/ }));
    expect(screen.getByText(answer.continent)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Languages/ }));
    expect(screen.getByText(answer.language)).toBeInTheDocument();
    submitGuess(answer.name);
    expect(
      screen.getByText("+760 points, try 1 of 3, 2 hints (-240)."),
    ).toBeInTheDocument();
  });

  test("three wrong guesses end the round with no points", () => {
    start();
    const answer = answerFor(SEED, 0);
    submitGuess(wrongName(answer.name));
    submitGuess(wrongName(answer.name));
    expect(screen.getByText(/One try left\./)).toBeInTheDocument();
    submitGuess(wrongName(answer.name));
    expect(screen.getByText("Out of tries")).toBeInTheDocument();
    expect(
      screen.getByText(`No points this round; the answer was ${answer.name}.`),
    ).toBeInTheDocument();
  });

  test("the type-ahead submits the highlighted suggestion", () => {
    start();
    const answer = answerFor(SEED, 0);
    const input = field();
    fireEvent.change(input, { target: { value: "germ" } });
    expect(screen.getByRole("button", { name: "Germany" })).toBeInTheDocument();
    fireEvent.keyDown(input, { key: "ArrowDown" });
    const form = input.closest("form");
    if (!form) throw new Error("input is not in a form");
    fireEvent.submit(form);
    if (answer.name === "Germany") {
      expect(screen.getByText("Solved")).toBeInTheDocument();
    } else {
      expect(
        screen.getByText("Not Germany. 2 tries left."),
      ).toBeInTheDocument();
    }
  });

  test("arrow keys, escape, blur and clicking a suggestion", () => {
    start();
    const answer = answerFor(SEED, 0);
    const input = field();
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "ger" } });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "ArrowUp" });
    fireEvent.keyDown(input, { key: "Escape" });
    fireEvent.blur(input);
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "ger" } });
    const option = screen.getByRole("button", { name: "Germany" });
    fireEvent.mouseDown(option);
    if (answer.name === "Germany") {
      expect(screen.getByText("Solved")).toBeInTheDocument();
    } else {
      expect(
        screen.getByText("Not Germany. 2 tries left."),
      ).toBeInTheDocument();
    }
  });

  test("a full run of right answers ends at 8,000 and can restart", () => {
    start();
    for (let index = 0; index < ROUNDS; index += 1) {
      submitGuess(answerFor(SEED, index).name);
      expect(screen.getByText("Solved")).toBeInTheDocument();
      const button = screen.getByRole("button", {
        name: index === ROUNDS - 1 ? "See the result" : "Next round",
      });
      fireEvent.click(button);
    }
    expect(
      screen.getByRole("heading", { name: "8,000 / 8,000 points" }),
    ).toBeInTheDocument();
    expect(document.querySelectorAll(".result-row")).toHaveLength(ROUNDS);
    fireEvent.click(screen.getByRole("button", { name: "Play again" }));
    expect(screen.getByText("Round 1 of 8")).toBeInTheDocument();
  });
});
