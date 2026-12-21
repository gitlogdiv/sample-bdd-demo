const BasePage = require('./BasePage');

class AddEmployeePage extends BasePage {
  constructor(page) {
    super(page);
    // locators auto-loaded from locators/AddEmployeePage.json by BasePage
  }

  async navigate() {
    await this.navigateTo('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  }
}

module.exports = AddEmployeePage;
