const { test: base, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { handleCookieConsent } = require('./cookieConsent');

const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await handleCookieConsent(page);
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await use(loginPage);
  },

  loginPostRequests: async ({ page }, use, testInfo) => {
    const requests = [];
    const pageOrigin = new URL(testInfo.project.use.baseURL).origin;

    page.on('request', (request) => {
      const requestUrl = new URL(request.url());
      if (
        request.method() === 'POST' &&
        requestUrl.origin === pageOrigin &&
        requestUrl.pathname === '/login'
      ) {
        requests.push(request);
      }
    });

    await use(requests);
  }
});

module.exports = { test, expect };
