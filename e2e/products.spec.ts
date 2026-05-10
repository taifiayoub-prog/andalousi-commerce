import { test, expect } from "@playwright/test";

test("home navigates to products", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("home-cta-products").click();
  await expect(page.getByTestId("products-page")).toBeVisible();
});

test("search filters products", async ({ page }) => {
  await page.goto("/products");
  await expect(page.getByTestId("product-card-sku-1")).toBeVisible();
  await page.getByTestId("product-search").fill("backpack");
  await expect(page.getByTestId("product-card-sku-2")).toBeVisible();
  await expect(page.getByTestId("product-card-sku-1")).toHaveCount(0);
});

test("category filter", async ({ page }) => {
  await page.goto("/products");
  await page.getByTestId("product-category-filter").selectOption("home");
  await expect(page).toHaveURL(/category=home/);
  await expect(page.getByTestId("product-card-sku-3")).toBeVisible();
  await expect(page.getByTestId("product-card-sku-1")).toHaveCount(0);
});

test("product detail", async ({ page }) => {
  await page.goto("/products/sku-1");
  await expect(page.getByTestId("product-title")).toHaveText("جيتي حرير — أطلس ليلي");
  await expect(page.getByTestId("add-to-cart")).toBeVisible();
});
