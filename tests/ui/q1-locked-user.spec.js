const { test, expect } = require('@playwright/test');

test('Locked user validation', async ({ page }) => {

  await page.goto('https://www.saucedemo.com');

  await page.fill('#user-name', 'locked_out_user');

  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');

  await expect(
    page.locator('[data-test="error"]')
  ).toContainText(
    'Sorry, this user has been locked out.'
  );

   await page.waitForTimeout(10000);
});