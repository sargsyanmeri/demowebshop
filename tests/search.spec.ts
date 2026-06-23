import { test, expect } from '@playwright/test';

import { APP_ROUTES } from './app_routes';
import { SearchPage } from './pages/search.page';
import { TAGS } from './tags';

const NO_RESULTS_SEARCH_TERM = 'zzznoproductsxxx';

test.describe('Search', { tag: [TAGS.search] }, () => {
  
  test.describe('Positive', { tag: [TAGS.positive] }, () => {
    test('P-01 | Valid keyword → results page shows matching products', { tag: [TAGS.smoke] }, async ({ page }) => {
      const searchPage = new SearchPage(page);

      await searchPage.searchFromHome('book');

      await expect(page).toHaveURL(/search/);
      await expect(searchPage.getProductItems().first()).toBeVisible();
    });

    test('P-02 | Same term in different cases → identical results', async ({ page }) => {
      const searchPage = new SearchPage(page);

      await searchPage.searchFromHome('Computer');
      const upperCaseCount = await searchPage.getProductItems().count();

      await searchPage.searchFromHome('computer');
      const lowerCaseCount = await searchPage.getProductItems().count();

      expect(upperCaseCount).toBe(lowerCaseCount);
    });

    test('P-03 | Partial keyword → results include matching products', async ({ page }) => {
      const searchPage = new SearchPage(page);

      await searchPage.searchFromHome('comp');

      await expect(page).toHaveURL(/search/);
      await expect(searchPage.getProductItems().first()).toBeVisible();
    });

    test('P-04 | Submit search by Enter → same results as button click', async ({ page }) => {
      const searchPage = new SearchPage(page);

      await searchPage.searchFromHome('laptop', 'enter');
      const enterResultCount = await searchPage.getProductItems().count();

      await searchPage.searchFromHome('laptop', 'button');
      const buttonResultCount = await searchPage.getProductItems().count();

      expect(enterResultCount).toBe(buttonResultCount);
    });
  });

  test.describe('Negative', { tag: [TAGS.negative] }, () => {
    test('N-01 | No matching products → no results message shown', async ({ page }) => {
      const searchPage = new SearchPage(page);

      await searchPage.searchFromHome(NO_RESULTS_SEARCH_TERM);

      await expect(page).toHaveURL(/search/);
      await expect(searchPage.getNoResultsMessage()).toBeVisible();
    });

    test('N-02 | Empty search → validation alert shown', async ({ page }) => {
      const searchPage = new SearchPage(page);

      await page.goto(APP_ROUTES.home);

      page.once('dialog', async (dialog) => {
        expect(dialog.message()).toContain('Please enter some search keyword');
        await dialog.accept();
      });

      await searchPage.getSearchButton().click({ noWaitAfter: true });
      await expect(page).toHaveURL(`${APP_ROUTES.home}/`);
    });

    test('N-03 | Special characters only → no crash, graceful handling', async ({ page }) => {
      const searchPage = new SearchPage(page);

      await searchPage.searchFromHome('@@@###');

      await expect(page).toHaveURL(/search|demowebshop/);
    });
  });
});
