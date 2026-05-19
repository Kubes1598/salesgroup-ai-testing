import { test, expect } from '@playwright/test';

test.describe('AI feature interactions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name=email]', process.env.TEST_EMAIL!);
    await page.fill('[name=password]', process.env.TEST_PASSWORD!);
    await page.click('[type=submit]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('AI response renders within 5s', async ({ page }) => {
    await page.click('[data-testid=ai-feature]');
    await page.fill('[data-testid=ai-input]', 'Generate a sales script');
    await page.click('[data-testid=ai-submit]');
    await expect(page.locator('[data-testid=ai-response]')).toBeVisible({
      timeout: 5000,
    });
  });

  test('AI response is non-empty', async ({ page }) => {
    await page.click('[data-testid=ai-feature]');
    await page.fill('[data-testid=ai-input]', 'Summarise this lead');
    await page.click('[data-testid=ai-submit]');
    const response = page.locator('[data-testid=ai-response]');
    await expect(response).toBeVisible({ timeout: 5000 });
    await expect(response).not.toBeEmpty();
  });
});
