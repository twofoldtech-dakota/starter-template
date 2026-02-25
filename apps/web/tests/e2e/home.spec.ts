import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test("should display the landing page", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Starter Template" })).toBeVisible();
  });

  test("should navigate to sign-in page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Sign In" }).click();
    await expect(page).toHaveURL("/sign-in");
  });

  test("should navigate to sign-up page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Get Started" }).click();
    await expect(page).toHaveURL("/sign-up");
  });
});
