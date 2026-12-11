const { test, expect } = require('@playwright/test');

const scenarios = [
  {
    name: 'POST /auth/login with unknown username',
    data: {
      username: 'unknown-user',
      password: 'Practice@123'
    },
    status: 401,
    message: 'Invalid username or password'
  },
  {
    name: 'POST /auth/login with empty username',
    data: {
      username: '',
      password: 'Practice@123'
    },
    status: 401,
    message: 'Invalid username or password'
  },
  {
    name: 'POST /auth/login with empty password',
    data: {
      username: 'qa.tester',
      password: ''
    },
    status: 401,
    message: 'Invalid username or password'
  },
  {
    name: 'POST /auth/login with missing username',
    data: {
      password: 'Practice@123'
    },
    status: 400,
    message: 'username and password are required'
  },
  {
    name: 'POST /auth/login with missing password',
    data: {
      username: 'qa.tester'
    },
    status: 400,
    message: 'username and password are required'
  },
  {
    name: 'POST /auth/login with empty JSON object',
    data: {},
    status: 400,
    message: 'username and password are required'
  }
];

test.describe('Auth API validation', () => {
  for (const scenario of scenarios) {
    test(scenario.name, async ({ request }) => {
      const response = await request.post('auth/login', {
        data: scenario.data
      });

      expect(response.status()).toBe(scenario.status);

      const body = await response.json();

      expect(body.error.status).toBe(scenario.status);
      expect(body.error.message).toBe(scenario.message);
    });
  }
});
