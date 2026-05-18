const { test, expect } = require('@playwright/test');

test('Performance glitch user full checkout flow', async ({ page }) => {

  // 1. Open website
  await page.goto('https://www.saucedemo.com');

  // 2. Login with performance_glitch_user
  await page.fill('#user-name', 'performance_glitch_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // 3. Reset App State
  await page.click('#react-burger-menu-btn');
  await page.click('#reset_sidebar_link');
  await page.click('#react-burger-cross-btn');

  // 4. Sort products Z to A
  await page.selectOption('.product_sort_container', 'za');

  // 5. Capture first product after sorting
  const firstProduct = page.locator('.inventory_item').first();
  const firstProductName = await firstProduct.locator('.inventory_item_name').textContent();

  // 6. Add first product to cart
  await firstProduct.locator('button.btn_inventory').click();

  // 7. Go to cart
  await page.click('.shopping_cart_link');

  // 8. Verify product in cart
  const cartItems = page.locator('.inventory_item_name');
  await expect(cartItems).toHaveCount(1);

  const cartProductName = await cartItems.textContent();

  expect(cartProductName.trim()).toBe(firstProductName.trim());

  // 9. Checkout
  await page.click('#checkout');

  await page.fill('#first-name', 'Jane');
  await page.fill('#last-name', 'Doe');
  await page.fill('#postal-code', '4000');

  await page.click('#continue');

  // 10. Verify product in checkout overview
  const overviewItems = page.locator('.inventory_item_name');
  await expect(overviewItems).toHaveCount(1);

  const overviewName = await overviewItems.textContent();

  expect(overviewName.trim()).toBe(firstProductName.trim());

  // 11. Verify total price is visible
  const totalLabel = page.locator('.summary_total_label');
  await expect(totalLabel).toBeVisible();

  const totalText = await totalLabel.textContent();
  console.log("Total Price:", totalText);

  // 12. Finish purchase
  await page.click('#finish');

  // 13. Verify success message
  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');

  // 14. Reset App State again
  await page.click('#react-burger-menu-btn');
  await page.click('#reset_sidebar_link');

  // 15. Logout
  await page.click('#logout_sidebar_link');
});