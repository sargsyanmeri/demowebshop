import { Locator, Page } from '@playwright/test';

import { APP_ROUTES } from '../app_routes';

interface LoginOptions {
  rememberMe?: boolean;
}

export class LoginPage {
  private readonly headerAccountLinks: Locator;

  constructor(private readonly page: Page) {
    this.headerAccountLinks = this.page.locator('.header-links .account');
  }

  /**
   * Opens the login page.
   */
  async goto(): Promise<void> {
    await this.page.goto(APP_ROUTES.login);
  }

  /**
   * Submits the login form with the given credentials.
   */
  async login(
    email: string,
    password: string,
    options: LoginOptions = {},
  ): Promise<void> {
    await this.page.getByLabel('Email:').fill(email);
    await this.page.getByLabel('Password:').fill(password);

    if (options.rememberMe) {
      await this.page.getByLabel('Remember me?').check();
    }

    await this.page.getByRole('button', { name: 'Log in' }).click();
  }

  /**
   * Returns the header link that displays the logged-in user's email.
   */
  getAccountLink(email: string): Locator {
    return this.headerAccountLinks.filter({ hasText: email });
  }

  getLoginLink(): Locator {
    return this.page.locator('.ico-login');
  }

  getValidationErrors(): Locator {
    return this.page.locator('.validation-summary-errors');
  }

  getFieldValidationError(): Locator {
    return this.page.locator('.field-validation-error').first();
  }
}
