const { test, expect } = require('@playwright/test');

test.describe('Products API', () => {
  test('GET /products - should return product list', async ({ request }) => {
    const response = await request.get('products');

    expect(response.status()).toBe(200);
    expect(response.headers()['x-sandbox-key']).toBeTruthy();

    const body = await response.json();

    expect(body.data).toBeInstanceOf(Array);
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.page).toBe(1);
    expect(body.limit).toBe(10);
    expect(body.total).toEqual(expect.any(Number));
    expect(body.totalPages).toEqual(expect.any(Number));
    expect(body.hasNext).toEqual(expect.any(Boolean));

    for (const product of body.data) {
      expect(product.id).toEqual(expect.any(Number));
      expect(product.name).toEqual(expect.any(String));
      expect(product.category).toEqual(expect.any(String));
      expect(product.price).toEqual(expect.any(Number));
      expect(product.stock).toEqual(expect.any(Number));
      expect(product.active).toEqual(expect.any(Boolean));
    }
  });

  test('GET /products - should support pagination', async ({ request }) => {
    const response = await request.get('products', {
      params: {
        page: 2,
        limit: 5
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.data).toBeInstanceOf(Array);
    expect(body.page).toBe(2);
    expect(body.limit).toBe(5);
    expect(body.total).toEqual(expect.any(Number));
    expect(body.totalPages).toEqual(expect.any(Number));
    expect(body.hasNext).toEqual(expect.any(Boolean));

    const expectedLength = Math.max(
      0,
      Math.min(body.limit, body.total - (body.page - 1) * body.limit)
    );

    expect(body.data.length).toBe(expectedLength);
  });
});