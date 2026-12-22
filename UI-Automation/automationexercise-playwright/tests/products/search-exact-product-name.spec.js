const { test, expect } = require('@playwright/test');
const { handleCookieConsent } = require('../../fixtures/cookieConsent');
const { ProductSearchPage } = require('../../pages/ProductSearchPage');
const { productSearchQueries } = require('../../test-data/productSearchScenarios');

test.describe('Product catalog search', () => {
  test('Search by an existing full product name', async ({ page }) => {
    const productSearchPage = new ProductSearchPage(page);

    // 1. Open /products in a fresh browser context and confirm the catalog and Search Product field are available.
    await productSearchPage.goto();
    await handleCookieConsent(page);
    await expect(productSearchPage.catalogHeading).toBeVisible();
    await expect(productSearchPage.searchInput).toBeVisible();

    // 2. Enter the exact query “Blue Top” and submit using the adjacent search button.
    await productSearchPage.search(productSearchQueries.exact);
    await expect.poll(
      () => new URL(page.url()).searchParams.get('search')
    ).toBe(productSearchQueries.exact);
    await expect(productSearchPage.resultsHeading).toBeVisible();
    await expect(productSearchPage.productCards).toHaveCount(1);
    await expect(productSearchPage.productNames).toHaveText(['Blue Top']);
    // The following product details are observed baselines from the test plan, not confirmed requirements.
    await expect(productSearchPage.productPrices).toHaveText(['Rs. 500']);
    await expect(productSearchPage.productDetailLinks).toHaveAttribute(
      'href',
      '/product_details/1'
    );
  });
});
