import { expect, test } from "@playwright/test";

test("should load the Shell and navigate between Remotes", async ({ page }) => {
  await page.goto("/login");

  // Login
  await page.getByLabel("Email Address").fill("user@demo.com");
  await page.getByLabel("Password").fill("Password123!");

  await page
    .getByRole("button", {
      name: "Sign In",
    })
    .click();

  // Verify successful authentication and navigation
  await expect(page).toHaveURL(/\/products$/);

  // Verify authenticated Shell navigation
  const productsLink = page.getByRole("link", {
    name: "Products",
    exact: true,
  });

  await expect(productsLink).toBeVisible();

  // Navigate to Cart
  await page
    .getByRole("link", {
      name: "Cart",
      exact: true,
    })
    .click();

  await expect(page).toHaveURL(/\/cart$/);

  // Navigate to Profile
  await page
    .getByRole("link", {
      name: "Profile",
      exact: true,
    })
    .click();

  await expect(page).toHaveURL(/\/profile$/);
});
