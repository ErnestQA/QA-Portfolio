const validationScenarios = [
  {
    title: 'blocks login when both fields are empty',
    email: '',
    password: '',
    expectedEmail: { valid: false, valueMissing: true, typeMismatch: false },
    expectedPassword: { valid: false, valueMissing: true }
  },
  {
    title: 'requires email when password is populated',
    email: '',
    password: 'SyntheticPassword123',
    expectedEmail: { valid: false, valueMissing: true, typeMismatch: false },
    expectedPassword: { valid: true, valueMissing: false }
  },
  {
    title: 'requires password when email has a valid format',
    email: 'qa.validation@example.com',
    password: '',
    expectedEmail: { valid: true, valueMissing: false, typeMismatch: false },
    expectedPassword: { valid: false, valueMissing: true }
  },
  {
    title: 'rejects malformed email when password is populated',
    email: 'invalid-email-format',
    password: 'SyntheticPassword123',
    expectedEmail: { valid: false, valueMissing: false, typeMismatch: true },
    expectedPassword: { valid: true, valueMissing: false }
  }
];

const invalidCredentials = {
  email: 'qa.nonexistent@example.com',
  password: 'InvalidTestPassword123'
};

module.exports = { validationScenarios, invalidCredentials };
