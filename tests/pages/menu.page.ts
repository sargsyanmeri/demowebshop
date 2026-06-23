import { Locator, Page } from '@playwright/test';

import { APP_ROUTES } from '../app_routes';

export class MenuPage {
  constructor(private readonly page: Page) {}

  /**
   * Opens the store homepage where the top menu is visible.
   */
  async goto(): Promise<void> {
    await this.page.goto(APP_ROUTES.home);
  }

  getTopMenu(): Locator {
    return this.page.locator('.top-menu');
  }

  getTopMenuLink(label: string): Locator {
    return this.getTopMenu().getByRole('link', { name: label });
  }

  getTopMenuItem(label: string): Locator {
    return this.page.locator('.top-menu > li').filter({
      has: this.page.getByRole('link', { name: label }),
    });
  }

  getSubMenuLink(parentLabel: string, label: string): Locator {
    return this.getTopMenuItem(parentLabel)
      .locator('ul.sublist')
      .getByRole('link', { name: label });
  }
}
