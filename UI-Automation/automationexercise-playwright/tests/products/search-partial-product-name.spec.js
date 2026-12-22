const { test, expect } = require('@playwright/test');
const { handleCookieConsent } = require('../../fixtures/cookieConsent');
const { ProductSearchPage } = require('../../pages/ProductSearchPage');
const { productSearchQueries } = require('../../test-data/productSearchScenarios');

test.describe('Product catalog search', () => {
  test('Search with a partial product name', async ({ page }) => {
    const productSearchPage = new ProductSearchPage(page);

    // 1. Start from /products in a fresh browser context and confirm the Search Product field is available.
    await productSearchPage.goto();
    await handleCookieConsent(page);
    await expect(productSearchPage.catalogHeading).toBeVisible();
    await expect(productSearchPage.searchInput).toBeVisible();

    // 2. Enter “Top” and submit the search.
    await productSearchPage.search(productSearchQueries.partial);
    await expect(productSearchPage.resultsHeading).toBeVisible();
    await expect(productSearchPage.productCards.filter({ hasText: 'Blue Top' }).first()).toBeVisible();
    await expect(productSearchPage.productCards.filter({ hasText: 'Winter Top' }).first()).toBeVisible();
  });
});
