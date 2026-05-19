import { test, expect } from '@playwright/test';

test.describe('Auth flow', () => {
  test('login with valid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name=email]', process.env.TEST_EMAIL!);
    await page.fill('[name=password]', process.env.TEST_PASSWORD!);
    await page.click('[type=submit]');
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('[data-testid=user-menu]')).toBeVisible();
  });

  test('login with invalid credentials shows error', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name=email]', 'wrong@example.com');
    await page.fill('[name=password]', 'wrongpassword');
    await page.click('[type=submit]');
    await expect(page.locator('[data-testid=auth-error]')).toBeVisible();
    await expect(page).toHaveURL('/login');
  });

  test('logout clears session', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name=email]', process.env.TEST_EMAIL!);
    await page.fill('[name=password]', process.env.TEST_PASSWORD!);
    await page.click('[type=submit]');
    await page.click('[data-testid=logout-btn]');
    await expect(page).toHaveURL('/login');
  });
});
