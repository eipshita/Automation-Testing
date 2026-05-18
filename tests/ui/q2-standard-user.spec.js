const { test, expect } = require('@playwright/test');

test('Standard user full purchase flow with validation', async ({ page }) => {

  // 1. Open website
  await page.goto('https://www.saucedemo.com');

  // 2. Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // 3. Open hamburger menu
  await page.click('#react-burger-menu-btn');

  // 4. Reset App State
  await page.click('#reset_sidebar_link');

  // Close menu (important step in real execution)
  await page.click('#react-burger-cross-btn');

  // 5. Add any 3 items to cart
  const items = page.locator('.btn_inventory');

  await items.nth(0).click();
  await items.nth(1).click();
  await items.nth(2).click();

  // 6. Go to cart
  await page.click('.shopping_cart_link');

  // 7. Verify 3 products in cart
  const cartItems = page.locator('.inventory_item_name');
  await expect(cartItems).toHaveCount(3);

  const productNames = await cartItems.allTextContents();
  console.log("Products in cart:", productNames);

  // 8. Click checkout
  await page.click('#checkout');

  // 9. Fill checkout details
  await page.fill('#first-name', 'John');
  await page.fill('#last-name', 'Doe');
  await page.fill('#postal-code', '1200');

  await page.click('#continue');

  // 10. Verify product names again on overview page
  const overviewItems = page.locator('.inventory_item_name');
  await expect(overviewItems).toHaveCount(3);

  // 11. Verify total price is visible
  const totalPrice = page.locator('.summary_total_label');
  await expect(totalPrice).toBeVisible();

  const totalText = await totalPrice.textContent();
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