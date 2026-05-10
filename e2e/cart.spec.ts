import { test, expect } from "@playwright/test";

test("add to cart updates badge and cart page", async ({ page }) => {
  await page.goto("/products/sku-1");
  await page.getByTestId("add-to-cart").click();
  await expect(page.getByTestId("cart-badge")).toHaveText("1");
  await page.goto("/cart");
  await expect(page.getByTestId("cart-page")).toBeVisible();
  await expect(page.getByTestId("cart-total")).toContainText("MAD");
});

test("clear cart", async ({ page }) => {
  await page.goto("/products/sku-2");
  await page.getByTestId("add-to-cart").click();
  await page.goto("/cart");
  await page.getByTestId("cart-clear").click();
  await expect(page.getByTestId("cart-empty")).toBeVisible();
});
