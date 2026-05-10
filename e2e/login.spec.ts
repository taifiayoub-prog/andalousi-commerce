import { test, expect } from "@playwright/test";

const email = process.env.E2E_LOGIN_EMAIL ?? "test@example.com";
const password = process.env.E2E_LOGIN_PASSWORD ?? "testpass123";

test("login with demo credentials redirects to products", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByTestId("login-page")).toBeVisible();
  await page.getByTestId("login-email").fill(email);
  await page.getByTestId("login-password").fill(password);
  await page.getByTestId("login-submit").click();
  await expect(page).toHaveURL(/\/products$/);
  await expect(page.getByTestId("products-page")).toBeVisible();
});

test("invalid login shows error", async ({ page }) => {
  await page.goto("/login");
  await page.getByTestId("login-email").fill("wrong@example.com");
  await page.getByTestId("login-password").fill("wrong");
  await page.getByTestId("login-submit").click();
  await expect(page.getByTestId("login-error")).toBeVisible();
});
