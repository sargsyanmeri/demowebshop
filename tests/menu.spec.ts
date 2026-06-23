import { test, expect } from '@playwright/test';

import { APP_ROUTES } from './app_routes';
import { MenuPage } from './pages/menu.page';
import { TAGS } from './tags';

const TOP_MENU_ITEMS = [
  'Books',
  'Computers',
  'Electronics',
  'Apparel & Shoes',
  'Digital downloads',
  'Jewelry',
  'Gift Cards',
] as const;

const NO_RESULTS_SEARCH_TERM = 'zzznoproductsxxx';

test.describe('Menu', { tag: [TAGS.menu] }, () => {
  
  test.describe('Positive', { tag: [TAGS.positive] }, () => {
    
    test.beforeEach(async ({ page }) => {
      const menuPage = new MenuPage(page);
      await menuPage.goto();
      await expect(menuPage.getTopMenu()).toBeVisible();
    });

    test('P-01 | Click top-level menu item → correct category page loads', { tag: [TAGS.smoke] }, async ({ page }) => {
      const menuPage = new MenuPage(page);

      await menuPage.getTopMenuLink('Books').click();
      await expect(page).toHaveURL(APP_ROUTES.categories.books);
    });

    test('P-02 | Hover Computers → subcategories are visible', async ({ page }) => {
      const menuPage = new MenuPage(page);

      await menuPage.getTopMenuItem('Computers').hover();
      await expect(menuPage.getSubMenuLink('Computers', 'Desktops')).toBeVisible();
      await expect(menuPage.getSubMenuLink('Computers', 'Notebooks')).toBeVisible();
      await expect(menuPage.getSubMenuLink('Computers', 'Accessories')).toBeVisible();
    });

    test('P-03 | Click submenu item → correct subcategory page loads', async ({ page }) => {
      const menuPage = new MenuPage(page);

      await menuPage.getTopMenuItem('Computers').hover();
      await menuPage.getSubMenuLink('Computers', 'Notebooks').click();
      await expect(page).toHaveURL(APP_ROUTES.categories.notebooks);
    });

    test('P-04 | All top-level menu items are present', async ({ page }) => {
      const menuPage = new MenuPage(page);

      for (const label of TOP_MENU_ITEMS) {
        await expect(
          menuPage.getTopMenuLink(label),
          `Top menu should contain "${label}"`,
        ).toBeVisible();
      }
    });

    test('P-05 | Electronics submenu links navigate correctly', async ({ page }) => {
      const menuPage = new MenuPage(page);

      await menuPage.getTopMenuItem('Electronics').hover();
      await menuPage.getSubMenuLink('Electronics', 'Camera, photo').click();
      await expect(page).toHaveURL(APP_ROUTES.categories.cameraPhoto);
    });
  });

  test.describe('Negative', { tag: [TAGS.negative] }, () => {
    test('N01 | Invalid category URL → page not found or no products', async ({ page }) => {
      const response = await page.goto(`${APP_ROUTES.home}/invalid-category-${NO_RESULTS_SEARCH_TERM}`);

      const statusCode = response?.status() ?? 0;
      const hasNoProducts = await page.getByText('No products were found').isVisible()
        .catch(() => false);
      const isNotFound = statusCode === 404;

      expect(isNotFound || hasNoProducts).toBeTruthy();
    });
  });
});
