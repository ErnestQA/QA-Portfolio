const { test, expect } = require('@playwright/test');

test.describe('Products API', () => {

  test('POST /auth/login with invalid password', async ({ request }) => {

    const response = await request.post('auth/login', {
      data: {
        username: 'qa.tester',
        password: 'Practice@121'
      }
    });

    expect(response.status()).toBe(401);

    const body = await response.json();

    console.log(body);

    expect(body.error.status).toBe(401);
    expect(body.error.message).toEqual(expect.any(String));
    expect(body.error.message.length).toBeGreaterThan(0);

  });

});