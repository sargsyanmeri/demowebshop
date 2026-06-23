import { test, expect } from '@playwright/test';

import { APP_ROUTES } from './app_routes';
import { createTestUser, TestUser } from './helpers/test-user';
import { LoginPage } from './pages/login.page';
import { RegisterPage } from './pages/register.page';
import { TAGS } from './tags';

test.describe('Login', { tag: [TAGS.login] }, () => {
  let testUser: TestUser;

  test.beforeAll(async ({ browser }, testInfo) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    testUser = createTestUser(testInfo.workerIndex);
    const registerPage = new RegisterPage(page);
    await registerPage.register(testUser);
    await page.goto(APP_ROUTES.logout);

    await context.close();
  });

  test.describe('Positive', { tag: [TAGS.positive] }, () => {
    test('P-01 | Valid credentials → redirected to homepage, username shown', { tag: [TAGS.smoke] }, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await test.step('Log in with valid credentials', async () => {
        await loginPage.goto();
        await loginPage.login(testUser.email, testUser.password);
      });

      await test.step('Verify redirect and logged-in state', async () => {
        await expect(page).toHaveURL(`${APP_ROUTES.home}/`);
        await expect(
          loginPage.getAccountLink(testUser.email),
          'Logged-in email should be visible in header',
        ).toBeVisible();
      });
    });

    test('P-02 | Remember Me checked → session persists after tab close', async ({ browser }) => {
      const context = await browser.newContext();
      const page = await context.newPage();
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login(testUser.email, testUser.password, { rememberMe: true });
      await expect(loginPage.getAccountLink(testUser.email)).toBeVisible();

      await page.close();
      const newPage = await context.newPage();
      await newPage.goto(APP_ROUTES.account);
      await expect(newPage).toHaveURL(APP_ROUTES.account);

      await context.close();
    });

    test('P-03 | Logout → session ends, guest links shown', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login(testUser.email, testUser.password);
      await page.goto(APP_ROUTES.logout);

      await expect(loginPage.getAccountLink(testUser.email)).not.toBeVisible();
      await expect(loginPage.getLoginLink()).toBeVisible();
    });

    test('P-04 | Login redirects to originally requested page', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await page.goto(APP_ROUTES.account);
      await expect(page).toHaveURL(/login/);
      await loginPage.login(testUser.email, testUser.password);

      await expect(page).toHaveURL(APP_ROUTES.account);
    });

    test('P-05 | Email in uppercase → login succeeds', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login(testUser.email.toUpperCase(), testUser.password);

      await expect(page).toHaveURL(`${APP_ROUTES.home}/`);
      await expect(loginPage.getAccountLink(testUser.email)).toBeVisible();
    });
  });

  test.describe('Negative', { tag: [TAGS.negative] }, () => {
    test('N-01 | Wrong password → error shown, stays on login page', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login(testUser.email, 'wrongPassword123!');

      await expect(page).toHaveURL(/login/);
      await expect(loginPage.getValidationErrors()).toBeVisible();
    });

    test('N-02 | Empty fields → validation error shown', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await page.getByRole('button', { name: 'Log in' }).click();

      await expect(page).toHaveURL(/login/);
      await expect(
        loginPage.getValidationErrors().or(loginPage.getFieldValidationError()).first(),
      ).toBeVisible();
    });

    test('N-03 | Unregistered email → error shown', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login('notregistered@example.com', 'SomePassword1!');

      await expect(page).toHaveURL(/login/);
      await expect(loginPage.getValidationErrors()).toBeVisible();
    });

    test('N-04 | Invalid email format → stays on login page', async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login('notanemail', testUser.password);

      await expect(page).toHaveURL(/login/);
    });

    test('N-05 | Access account page without login → redirected to login', async ({ page }) => {
      await page.goto(APP_ROUTES.account);
      await expect(page).toHaveURL(/login/);
    });
  });
});
