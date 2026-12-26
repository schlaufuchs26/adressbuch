import { expect, test } from "@playwright/test";

/**
 * Boot smoke test for Adressbuch in a real browser.
 *
 * happy-dom covers the game logic and the React flow; this file covers what
 * only a layout engine sees: the three address cards sit side by side on a
 * laptop screen, the type-ahead opens, and the round fits 1280x757 without
 * scrolling sideways or down.
 */

const LAPTOP = { width: 1280, height: 757 };

test("the app boots in a real browser", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.setViewportSize(LAPTOP);
  await page.goto("/");

  await expect(page.locator("#root")).not.toBeEmpty();
  await expect(
    page.getByRole("heading", { name: "Three addresses, one country" }),
  ).toBeVisible();
  await expect(page).toHaveTitle(/Adressbuch/);
  expect(pageErrors).toEqual([]);
});

test("a round shows three envelopes and answers the type-ahead", async ({
  page,
}) => {
  await page.setViewportSize(LAPTOP);
  await page.goto("/");
  await page.getByRole("button", { name: "Open the address book" }).click();

  await expect(page.getByText("Round 1 of 8")).toBeVisible();
  await expect(page.locator(".address-card")).toHaveCount(3);

  const input = page.getByLabel("Country");
  await input.fill("Narnia");
  await page.getByRole("button", { name: "Guess" }).click();
  await expect(page.getByText("Pick a country from the list.")).toBeVisible();

  await input.fill("Ger");
  await expect(page.getByRole("button", { name: "Germany" })).toBeVisible();
  await page
    .getByRole("button", { name: "Germany" })
    .dispatchEvent("mousedown");
  await expect(page.getByText(/Not Germany\.|Solved/)).toBeVisible();
});

test("the round screen fits the laptop viewport", async ({ page }) => {
  await page.setViewportSize(LAPTOP);
  await page.goto("/");
  await page.getByRole("button", { name: "Open the address book" }).click();

  const doc = await page.evaluate(() => {
    const el = document.scrollingElement;
    return {
      scrollWidth: el?.scrollWidth ?? 0,
      scrollHeight: el?.scrollHeight ?? 0,
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
    };
  });
  expect(doc.scrollWidth).toBeLessThanOrEqual(doc.innerWidth);
  expect(doc.scrollHeight).toBeLessThanOrEqual(doc.innerHeight + 1);

  const tops = await page
    .locator(".address-card")
    .evaluateAll((cards) =>
      cards.map((card) => Math.round(card.getBoundingClientRect().top)),
    );
  expect(tops).toHaveLength(3);
  expect(new Set(tops).size).toBe(1);
});
