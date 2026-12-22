const { test, expect } = require('../../fixtures/testFixtures');
const { invalidCredentials } = require('../../test-data/loginScenarios');

test('shows the server error for invalid credentials', async ({
  page,
  loginPage,
  loginPostRequests
}, testInfo) => {
  await loginPage.fillCredentials(invalidCredentials.email, invalidCredentials.password);

  await expect(loginPage.emailInput).toHaveValue(invalidCredentials.email);
  await expect(loginPage.passwordInput).toHaveValue(invalidCredentials.password);

  const pageOrigin = new URL(testInfo.project.use.baseURL).origin;
  const responsePromise = page.waitForResponse((response) => {
    const requestUrl = new URL(response.url());
    return (
      response.request().method() === 'POST' &&
      requestUrl.origin === pageOrigin &&
      requestUrl.pathname === '/login'
    );
  });

  await loginPage.submit();
  const response = await responsePromise;

  expect(response.request().method()).toBe('POST');
  expect(new URL(response.url()).pathname).toBe('/login');
  expect(response.status()).toBe(200);
  expect(loginPostRequests).toHaveLength(1);
  await expect(loginPage.invalidCredentialsMessage).toBeVisible();
  await expect(loginPage.loginHeading).toBeVisible();
});
