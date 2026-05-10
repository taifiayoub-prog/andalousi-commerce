import { test, expect } from "@playwright/test";

test("checkout sandbox happy path", async ({ page }) => {
  await page.goto("/products/sku-3");
  await page.getByTestId("add-to-cart").click();
  await page.goto("/checkout");
  await page.getByTestId("checkout-name").fill("Test User");
  await page.getByTestId("checkout-address").fill("123 Test St");
  await page.getByTestId("checkout-card").fill("4242424242424242");
  await page.getByTestId("checkout-submit").click();
  await expect(page.getByTestId("checkout-success")).toBeVisible();
});
