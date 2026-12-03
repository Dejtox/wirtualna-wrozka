import { expect, test } from "@playwright/test";

test("guest sees the home page and the encyclopedia, but not readings", async ({ page }) => {
  await page.goto("pl");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goto("pl/cards/the-star");
  await expect(page.getByRole("heading", { name: "Gwiazda" })).toBeVisible();
  await page.goto("pl/tarot");
  await expect(page).toHaveURL(/\/pl\/login\?next=%2Ftarot/);
});

test("both looks can be switched", async ({ page }) => {
  await page.goto("en");
  await page.getByRole("button", { name: "Ink" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "ink");
  await page.getByRole("button", { name: "Golden Night" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "gold");
});

test("a new account can draw cards, ask the ball and keep a journal", async ({ page }) => {
  await page.goto("pl/register");
  await page.getByLabel("E-mail").fill(`e2e-${Date.now()}@example.com`);
  await page.getByLabel("Hasło").fill("bardzo-tajne-haslo");
  await page.getByRole("button", { name: "Załóż konto" }).click();
  await expect(page).toHaveURL(/\/pl\/tarot$/);

  await page.getByLabel("Twoje pytanie (opcjonalnie)").fill("Co przyniesie zima?");
  await page.getByRole("button", { name: "Rozłóż karty" }).click();
  await expect(page).toHaveURL(/\/pl\/readings\/.+\?fresh=1/);
  await page.getByRole("button", { name: "Odkryj wszystkie" }).click();
  await expect(page.locator(".reading-text__item")).toHaveCount(3);

  await page.getByLabel("Notatka").fill("Sprawdzić w lutym.");
  await page.getByRole("button", { name: "Zapisz notatkę" }).click();
  await expect(page.getByRole("status")).toContainText("Zapisano");

  await page.goto("pl/crystal-ball");
  await page.getByLabel("Twoje pytanie").fill("Czy będzie śnieg?");
  await page.getByRole("button", { name: "Zapytaj kulę" }).click();
  await expect(page.getByText("Kula odpowiada")).toBeVisible({ timeout: 10_000 });

  await page.goto("pl/journal");
  await expect(page.locator(".journal li")).toHaveCount(2);
});
