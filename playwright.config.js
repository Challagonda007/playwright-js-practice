const { trace } = require("node:console");

const config = {

  TestDir:'./tests',
  timeout:30*1000,
  expect:
  {
    timeout:5000,
  },
  reporter : 'html',

  use:
  {
    browserName: 'chromium',
    headless: false,
    screenshot:'on',
    trace:'retain-on-failure',
  }
};

module.exports = config;