const { test, expect } = require('@playwright/test');
const { handleCookieConsent } = require('../../fixtures/cookieConsent');
const { ProductSearchPage } = require('../../pages/ProductSearchPage');
const { productSearchQueries } = require('../../test-data/productSearchScenarios');

test.describe('Product catalog search', () => {
  test('Verify case-insensitive product search', async ({ page }) => {
    const productSearchPage = new ProductSearchPage(page);

    // 1. Start from /products in a fresh browser context and confirm Search Product is available.
    await productSearchPage.goto();
    await handleCookieConsent(page);
    await expect(productSearchPage.searchInput).toBeVisible();

    // 2. Search for “Blue Top” and record the matching product names.
    await productSearchPage.search(productSearchQueries.exact);
    await expect(productSearchPage.resultsHeading).toBeVisible();
    await expect(productSearchPage.productNames).toHaveText(['Blue Top']);
    const uppercaseResultNames = await productSearchPage.productNames.allTextContents();

    // 3. Replace the query with lowercase “blue top” and submit again.
    await productSearchPage.search(productSearchQueries.lowercase);
    await expect(productSearchPage.resultsHeading).toBeVisible();
    await expect(productSearchPage.productNames).toHaveText(['Blue Top']);
    const lowercaseResultNames = await productSearchPage.productNames.allTextContents();
    expect(uppercaseResultNames).toEqual(['Blue Top']);
    expect(lowercaseResultNames).toEqual(['Blue Top']);
    expect(lowercaseResultNames).toEqual(uppercaseResultNames);
  });
});
