const { test, expect } = require('@playwright/test');
const { handleCookieConsent } = require('../../fixtures/cookieConsent');
const { ProductSearchPage } = require('../../pages/ProductSearchPage');
const { productSearchQueries } = require('../../test-data/productSearchScenarios');

test.describe('Product catalog search', () => {
  test('Search with no matching results', async ({ page }) => {
    const productSearchPage = new ProductSearchPage(page);

    // 1. Start from /products in a fresh browser context and confirm Search Product is available.
    await productSearchPage.goto();
    await handleCookieConsent(page);
    await expect(productSearchPage.searchInput).toBeVisible();

    // 2. Enter the unique no-match query and submit.
    await productSearchPage.search(productSearchQueries.noResults);
    await expect(productSearchPage.resultsHeading).toBeVisible();
    await expect(productSearchPage.productCards).toHaveCount(0);
  });
});
