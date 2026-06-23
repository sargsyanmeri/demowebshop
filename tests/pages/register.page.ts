import { expect, Page } from '@playwright/test';

import { APP_ROUTES } from '../app_routes';
import { TestUser } from '../helpers/test-user';

export class RegisterPage {
  constructor(private readonly page: Page) {}

  /**
   * Opens the customer registration page.
   */
  async goto(): Promise<void> {
    await this.page.goto(APP_ROUTES.register);
  }

  /**
   * Registers a new customer and waits for the success page.
   */
  async register(user: TestUser): Promise<void> {
    await this.goto();
    await this.page.getByLabel('First name:').fill(user.firstName);
    await this.page.getByLabel('Last name:').fill(user.lastName);
    await this.page.getByLabel('Email:').fill(user.email);
    await this.page.getByLabel('Password:', { exact: true }).fill(user.password);
    await this.page.getByLabel('Confirm password:').fill(user.password);
    await this.page.getByRole('button', { name: 'Register' }).click();
    await expect(this.page).toHaveURL(/registerresult/);
  }
}
