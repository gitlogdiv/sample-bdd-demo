const BasePage = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    // this.locators is auto-loaded from locators/CartPage.json by BasePage
  }

  async clickCategory(categoryKey) {
    const selector = this.locators[categoryKey];
    await this.click(selector);
    await this.waitForNetworkIdle();
  }

  async clickProductCard(productKey) {
    const selector = this.locators[productKey];
    await this.click(selector);
    await this.waitForPageLoad();
  }

  async addToCart() {
    const alertPromise = this.handleAlert('accept');
    await this.click(this.locators.addToCartButton);
    return await alertPromise;
  }

  async navigateToCart() {
    await this.click(this.locators.cartNavLink);
    await this.waitForNetworkIdle();
  }

  async getCartRowCount() {
    await this.page.waitForSelector(this.locators.cartRows, { state: 'attached', timeout: this.timeout });
    const rows = await this.page.$$(this.locators.cartRows);
    return rows.length;
  }

  async getCartTotal() {
    const text = await this.getText(this.locators.cartTotal);
    return text.trim();
  }

  async isProductInCart(productName) {
    const rows = await this.page.$$(this.locators.cartRows);
    for (const row of rows) {
      const text = await row.textContent();
      if (text.includes(productName)) return true;
    }
    return false;
  }

  async deleteFromCart() {
    await this.click(this.locators.cartDeleteLink);
  }

  async isOrderConfirmed() {
    await this.page.waitForSelector(this.locators.orderConfirmationHeading, { state: 'visible', timeout: this.timeout });
    const text = await this.getText(this.locators.orderConfirmationHeading);
    return text.includes('Thank you for your purchase!');
  }
}

module.exports = CartPage;
