# Adressbuch

Three real addresses from one country, written the way that country writes
them: no country name, no flag. Read the postcode, the street word and the
order of things, then name the country.

Live: https://schlaufuchs26.github.io/adressbuch/

## How to play

Eight rounds per game, drawn from a pool of 38 countries. Three guesses per
round pay 1000, 600 and 300 points. Two hints cost 120 each: the continent and
the languages. A wrong guess spends a try and names the country you picked;
three wrong guesses end the round at 0. The reveal explains the format behind
the addresses: postcode shape, number order, script and street words.

## Two ways in

1. **Read the mechanics.** The postcode's shape, the place of the house number
   and the script narrow the country before a word is translated: 1234 AB is the
   Netherlands, A1A 1A1 is Canada, 00-000 with a hyphen is Poland, 110 00 with a
   space is Czechia, 5+3 with a hyphen is Brazil and 4+3 is Portugal. A player
   without specialist knowledge can sort the shapes by eye.
2. **Read the words.** Street words and town names anchor the language area:
   Rue, Via, Calle, Straße, ul., ул., Jalan, Jl., Đường, ถนน, شارع. A town you
   know (Wien, Kraków, Guadalajara, Sendai) confirms the country when the
   postcode is unfamiliar.

Route 1 needs no specialist knowledge at all; route 2 draws on general
knowledge of languages and places. Each reveal states the rule, so the next
round's postcode is one you have already read.

## Data

`src/data/rounds.ts` holds 38 rounds of three addresses each, with a reveal
sentence per round. Streets and towns are real; postcodes were checked against
postal-code lookups for the less familiar formats (Argentina's CPA, Ireland's
Eircode, Mexico's colonia format, Norway's 4-digit codes). `src/data/countries.ts`
carries 150 countries with continent and main language for the type-ahead and
the two hints.

## Tests

- `tests/game.test.ts`: normalisation, alias lookup, type-ahead, scoring, seeded
  round picking.
- `tests/data.test.ts`: every round has a known country, three addresses and a
  reveal; no address line prints the answer's name or an alias.
- `tests/frontend.test.tsx`: intro, wrong guesses, hints, three-strike loss, a
  full 8-round run and restart.
- `e2e/smoke.playwright.ts`: real Chromium boot, type-ahead, and the three cards
  side by side inside a 1280x757 viewport.

Run `bun run checks`, `bun run test:e2e`, `bun run build`.
