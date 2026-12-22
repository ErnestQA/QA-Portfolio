const { errors } = require('@playwright/test');
const { test, expect } = require('../../fixtures/testFixtures');
const { validationScenarios } = require('../../test-data/loginScenarios');

test.describe('Login client-side validation', () => {
  for (const scenario of validationScenarios) {
    test(scenario.title, async ({ page, loginPage, loginPostRequests }, testInfo) => {
      await loginPage.fillCredentials(scenario.email, scenario.password);

      await expect(loginPage.emailInput).toHaveValue(scenario.email);
      await expect(loginPage.passwordInput).toHaveValue(scenario.password);

      const pageOrigin = new URL(testInfo.project.use.baseURL).origin;
      const loginRequestPromise = page.waitForRequest((request) => {
        const requestUrl = new URL(request.url());
        return (
          request.method() === 'POST' &&
          requestUrl.origin === pageOrigin &&
          requestUrl.pathname === '/login'
        );
      }, { timeout: 5000 }).then(
        () => true,
        (error) => {
          if (error instanceof errors.TimeoutError) {
            return false;
          }
          throw error;
        }
      );

      await loginPage.submit();

      const emailValidity = await loginPage.readValidity(loginPage.emailInput);
      const passwordValidity = await loginPage.readValidity(loginPage.passwordInput);

      expect(emailValidity).toMatchObject(scenario.expectedEmail);
      expect(passwordValidity).toMatchObject(scenario.expectedPassword);

      if (!scenario.expectedEmail.valid) {
        expect(emailValidity.validationMessage).not.toBe('');
      }
      if (!scenario.expectedPassword.valid) {
        expect(passwordValidity.validationMessage).not.toBe('');
      }

      expect(await loginRequestPromise).toBe(false);
      expect(loginPostRequests).toHaveLength(0);
    });
  }
});
