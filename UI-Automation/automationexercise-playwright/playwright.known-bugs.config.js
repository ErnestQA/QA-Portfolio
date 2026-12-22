const { defineConfig } = require('@playwright/test');
const defaultConfig = require('./playwright.config');

module.exports = defineConfig({
  ...defaultConfig,
  grep: /@known-bug/,
  grepInvert: undefined
});
