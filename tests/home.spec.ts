import { test, expect } from '@playwright/test';

import { APP_ROUTES } from './app_routes';
import { HomePage } from './pages/home.page';
import { TAGS } from './tags';

test.describe('Homepage', { tag: [TAGS.home] }, () => {
  
  test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
  });

  test('P-01 | Homepage loads with correct title', { tag: [TAGS.smoke, TAGS.positive] }, async ({ page }) => {
    await expect(page).toHaveTitle(/Demo Web Shop/);
    await expect(page).toHaveURL(`${APP_ROUTES.home}/`);
  });

  test('P-02 | Header links are visible for guest user', { tag: [TAGS.positive] }, async ({ page }) => {
    const homePage = new HomePage(page);

    await expect(homePage.getRegisterLink()).toBeVisible();
    await expect(homePage.getLoginLink()).toBeVisible();
    await expect(homePage.getShoppingCartLink()).toBeVisible();
    await expect(homePage.getWishlistLink()).toBeVisible();
  });

  test('P-03 | Featured products section is displayed', { tag: [TAGS.positive] }, async ({ page }) => {
    const homePage = new HomePage(page);

    await expect(
      homePage.getFeaturedProducts().first(),
      'At least one featured product should be visible',
    ).toBeVisible();
  });

  test('P-04 | Logo click navigates back to homepage', { tag: [TAGS.positive] }, async ({ page }) => {
    const homePage = new HomePage(page);

    await page.goto(APP_ROUTES.categories.books);
    await homePage.getLogoLink().click();

    await expect(page).toHaveURL(`${APP_ROUTES.home}/`);
  });
});
