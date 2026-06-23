import { Locator, Page } from '@playwright/test';

import { APP_ROUTES } from '../app_routes';

export class SearchPage {
  constructor(private readonly page: Page) {}

  /**
   * Opens the homepage and performs a search.
   */
  async searchFromHome(term: string, method: 'button' | 'enter' = 'button'): Promise<void> {
    await this.page.goto(APP_ROUTES.home);
    await this.getSearchInput().fill(term);

    if (method === 'enter') {
      await this.getSearchInput().press('Enter');
      return;
    }

    await this.getSearchButton().click();
  }

  getSearchInput(): Locator {
    return this.page.locator('#small-searchterms');
  }

  getSearchButton(): Locator {
    return this.page.getByRole('button', { name: 'Search' });
  }

  getProductItems(): Locator {
    return this.page.locator('.product-item');
  }

  getNoResultsMessage(): Locator {
    return this.page.getByText('No products were found that matched your criteria.');
  }
}
