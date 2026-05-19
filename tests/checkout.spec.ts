import { test, expect } from '@playwright/test';

test.describe('Checkout flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name=email]', process.env.TEST_EMAIL!);
    await page.fill('[name=password]', process.env.TEST_PASSWORD!);
    await page.click('[type=submit]');
  });

  test('plan selection page loads', async ({ page }) => {
    await page.goto('/plans');
    await expect(page.locator('[data-testid=plan-list]')).toBeVisible();
  });

  test('checkout init returns Stripe session', async ({ request }) => {
    const res = await request.post('/api/checkout/init', {
      headers: { Authorization: `Bearer ${process.env.TEST_TOKEN}` },
      data: { planId: 'pro' },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty('sessionId');
  });
});
