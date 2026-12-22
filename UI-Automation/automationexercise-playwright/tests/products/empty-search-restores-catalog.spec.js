const { test, expect } = require('@playwright/test');
const { handleCookieConsent } = require('../../fixtures/cookieConsent');
const { ProductSearchPage } = require('../../pages/ProductSearchPage');
const { productSearchQueries } = require('../../test-data/productSearchScenarios');

test.describe('Product catalog search', () => {
  test('Clear a search and restore the catalog', async ({ page }) => {
    const productSearchPage = new ProductSearchPage(page);

    // 1. Start from /products in a fresh browser context and confirm the field and catalog are available.
    await productSearchPage.goto();
    await handleCookieConsent(page);
    await expect(productSearchPage.catalogHeading).toBeVisible();
    await expect(productSearchPage.searchInput).toBeVisible();

    // 2. Search for a non-empty product name, Blue Top.
    await productSearchPage.search(productSearchQueries.exact);
    await expect(productSearchPage.resultsHeading).toBeVisible();
    await expect(productSearchPage.productCards.first()).toBeVisible();

    // 3. Clear the query completely and submit the empty search.
    await productSearchPage.clearSearch();
    await expect(productSearchPage.searchInput).toBeEmpty();
    await productSearchPage.submitSearch();
    await expect(productSearchPage.catalogHeading).toBeVisible();
    await expect(productSearchPage.productCards.first()).toBeVisible();
  });
});
