const { test, expect } = require('@playwright/test');

const scenarios = [
  {
    name: 'GET /products without Authorization'
  },
  {
    name: 'GET /products with an invalid Bearer token',
    headers: {
      Authorization: 'Bearer invalid_token_123'
    }
  }
];

test.describe('Products API authentication', () => {
  for (const scenario of scenarios) {
    test(scenario.name, async ({ request }) => {
      const options = scenario.headers ? { headers: scenario.headers } : {};
      const response = await request.get('products', options);

      expect(response.status()).toBe(200);

      const body = await response.json();

      expect(body.data).toBeInstanceOf(Array);
      expect(body.page).toEqual(expect.any(Number));
      expect(body.limit).toEqual(expect.any(Number));
      expect(body.total).toEqual(expect.any(Number));
      expect(body.totalPages).toEqual(expect.any(Number));
      expect(body.hasNext).toEqual(expect.any(Boolean));
    });
  }
});