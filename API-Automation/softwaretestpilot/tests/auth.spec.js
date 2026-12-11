const { test, expect } = require('@playwright/test');

test.describe('Products API', () => {

  test('POST /auth/login', async ({ request }) => {

    const response = await request.post('auth/login', {
      data: {
        username: 'qa.tester',
        password: 'Practice@123'
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    const token = body.token;

    expect(token).toEqual(expect.any(String));

    expect(body.token).toBeTruthy();
    expect(body.tokenType).toBe('Bearer');

    const productResponse = await request.get('products', {
  headers: {
    Authorization: `Bearer ${token}`
  }
  
    });

    expect(productResponse.status()).toBe(200);

    const productBody = await productResponse.json();

    expect(productBody.data).toBeInstanceOf(Array);
    expect(productBody.data.length).toBeGreaterThan(0);

    console.log(productBody.data[0]);

    expect(productBody.data[0].id).toEqual(expect.any(Number));
    expect(productBody.data[0].name).toEqual(expect.any(String));
    expect(productBody.data[0].price).toEqual(expect.any(Number));
    expect(productBody.data[0].price).toBeGreaterThan(0);
    expect(productBody.data.length).toBeGreaterThan(0);

    expect(productBody.data[0].active).toEqual(expect.any(Boolean));
  });

});