const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const highlighter = require('../utils/ElementHighlighter');

// Dedicated step for Add to Cart — handles the dialog robustly via CartPage.addToCart()
// which registers the listener BEFORE the click, avoiding the double-accept race in LoginSteps.
When('User adds product to cart', async function () {
  const cartPage = this.scenarioContext.getPageObject('cartPage');
  const message = await cartPage.addToCart();
  this.scenarioContext.setContextData('lastDialogMessage', message);
  console.log(`💬 Dialog captured: ${message}`);
});

When('User waits for product grid to load', async function () {
  const page = this.scenarioContext.getPage();
  await page.waitForSelector('#tbodyid .card', { state: 'visible', timeout: 15000 });
});

When('User waits for cart to load', async function () {
  const page = this.scenarioContext.getPage();
  await page.waitForSelector('#tbodyid', { state: 'visible', timeout: 15000 });
});

Then('Cart should contain {int} product rows', async function (expectedCount) {
  const cartPage = this.scenarioContext.getPageObject('cartPage');
  const page = this.scenarioContext.getPage();

  const locator = this.scenarioContext.getLocator('cartRows');
  await page.waitForSelector(locator, { state: 'attached', timeout: 10000 });

  const actualCount = await cartPage.getCartRowCount();
  expect(actualCount).toBe(expectedCount);
  console.log(`Cart row count verified: expected=${expectedCount}, actual=${actualCount}`);
});

When('User opens place order modal', async function () {
  const page = this.scenarioContext.getPage();
  const locator = this.scenarioContext.getLocator('placeOrderButton');
  // Dedicated step — no dialog listener, so no pending handler accumulates.
  await page.click(locator);
  await page.waitForSelector('#orderModal', { state: 'visible', timeout: 10000 });
  console.log('Place Order modal opened');
});

When('User deletes product from cart', async function () {
  const cartPage = this.scenarioContext.getPageObject('cartPage');
  await cartPage.deleteFromCart();
  console.log('Product deleted from cart');
});

Then('Cart should be empty', async function () {
  const page = this.scenarioContext.getPage();
  await page.waitForFunction(() => document.querySelectorAll('#tbodyid tr').length === 0, { timeout: 10000 });
  console.log('Cart is empty - all products removed');
});

When('User completes the purchase', async function () {
  const page = this.scenarioContext.getPage();
  const locator = this.scenarioContext.getLocator('purchaseButton');
  // No dialog listener — avoids double-handler collision with any pending handler.
  // networkidle wait ensures the addorder API call finishes before asserting the SweetAlert.
  await page.click(locator);
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  console.log('Purchase button clicked');
});

Then('Order confirmation should be displayed', async function () {
  const cartPage = this.scenarioContext.getPageObject('cartPage');
  const confirmed = await cartPage.isOrderConfirmed();
  expect(confirmed).toBe(true);
  console.log('Order confirmation displayed: Thank you for your purchase!');
});
