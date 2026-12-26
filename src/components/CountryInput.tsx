import { type KeyboardEvent, useId, useMemo, useState } from "react";
import { COUNTRIES } from "../data/countries";
import { suggestions } from "../game/engine";

type Props = {
  onSubmit: (text: string) => void;
};

/**
 * Country field with a type-ahead over the country list. Enter submits the
 * highlighted suggestion, or the typed text when nothing is highlighted; the
 * game resolves exact names and aliases itself.
 */
export function CountryInput({ onSubmit }: Props) {
  const [value, setValue] = useState("");
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);
  const listId = useId();
  const matches = useMemo(() => suggestions(value, COUNTRIES), [value]);

  function submit(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    setValue("");
    setActive(-1);
    setOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      if (matches.length === 0) return;
      event.preventDefault();
      setOpen(true);
      setActive((current) => Math.min(current + 1, matches.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => Math.max(current - 1, -1));
    } else if (event.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  }

  return (
    <form
      className="guess-form"
      onSubmit={(event) => {
        event.preventDefault();
        const picked = active >= 0 ? matches[active] : undefined;
        submit(picked ? picked.name : value);
      }}
    >
      <div className="field">
        <input
          type="text"
          value={value}
          aria-label="Country"
          placeholder="Type a country"
          autoComplete="off"
          spellCheck={false}
          aria-autocomplete="list"
          aria-controls={listId}
          onChange={(event) => {
            setValue(event.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
        />
        {open && matches.length > 0 && (
          <ul className="suggestions" id={listId}>
            {matches.map((country, index) => (
              <li key={country.code}>
                <button
                  type="button"
                  className={
                    index === active ? "suggestion active" : "suggestion"
                  }
                  onMouseDown={(event) => {
                    event.preventDefault();
                    submit(country.name);
                  }}
                >
                  {country.name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <button type="submit" className="primary">
        Guess
      </button>
    </form>
  );
}
