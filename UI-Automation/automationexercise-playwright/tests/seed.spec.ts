const { test, expect } = require('@playwright/test');
const { handleCookieConsent } = require('../fixtures/cookieConsent');

test('application homepage is ready for exploration @seed', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await handleCookieConsent(page);

  await expect(page).toHaveTitle(/Automation Exercise/i);
  await expect(page.getByRole('link', { name: /Home$/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Products$/ })).toBeVisible();
});
