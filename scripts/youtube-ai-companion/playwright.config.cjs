const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({ testDir: './tests/browser', use: { channel: process.env.CI ? undefined : 'chrome', headless: true }, reporter: 'list' });
