import { Locator, Page } from '@playwright/test';

import { APP_ROUTES } from '../app_routes';

export class HomePage {
  constructor(private readonly page: Page) {}

  /**
   * Opens the store homepage.
   */
  async goto(): Promise<void> {
    await this.page.goto(APP_ROUTES.home);
  }

  getLogoLink(): Locator {
    return this.page.locator('.header-logo a');
  }

  getFeaturedProducts(): Locator {
    return this.page.locator('.product-grid .product-item');
  }

  getRegisterLink(): Locator {
    return this.page.getByRole('link', { name: 'Register' });
  }

  getLoginLink(): Locator {
    return this.page.getByRole('link', { name: 'Log in' });
  }

  getShoppingCartLink(): Locator {
    return this.page.locator('.header-links .ico-cart').first();
  }

  getWishlistLink(): Locator {
    return this.page.locator('.header-links .ico-wishlist').first();
  }
}
