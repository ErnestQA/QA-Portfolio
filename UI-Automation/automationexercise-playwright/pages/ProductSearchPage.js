class ProductSearchPage {
  constructor(page) {
    this.page = page;
    this.catalogHeading = page.getByRole('heading', { name: 'All Products', exact: true });
    this.resultsHeading = page.getByRole('heading', { name: 'Searched Products', exact: true });
    this.searchInput = page.getByRole('textbox', { name: 'Search Product', exact: true });
    this.searchButton = page.locator('#submit_search');
    this.productCards = page.locator('.product-image-wrapper');
    this.productNames = this.productCards.locator('.productinfo p');
    this.productPrices = this.productCards.locator('.single-products > .productinfo h2');
    this.productDetailLinks = this.productCards.locator('.choose a');
  }

  async goto() {
    await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
  }

  async search(query) {
    await this.searchInput.fill(query);
    await Promise.all([
      this.page.waitForURL(
        (url) => url.searchParams.get('search') === query,
        { waitUntil: 'domcontentloaded' }
      ),
      this.submitSearch()
    ]);
  }

  async clearSearch() {
    await this.searchInput.fill('');
  }

  async submitSearch() {
    await this.searchButton.click();
  }
}

module.exports = { ProductSearchPage };
