const BasePage = require('./BasePage');

class SignUpPage extends BasePage {
  constructor(page) {
    super(page);
    // this.locators is auto-loaded from locators/SignUpPage.json by BasePage
  }

  /**
   * Open the Sign Up modal via the top navigation link
   */
  async openSignUpModal() {
    await this.click(this.locators.signUpNavLink);
    await this.waitForElement(this.locators.signUpModal);
  }

  /**
   * Check if the Sign Up modal is visible
   * @returns {boolean}
   */
  async isSignUpModalVisible() {
    return await this.isVisible(this.locators.signUpModal);
  }

  /**
   * Enter a unique username, appending a timestamp so repeated runs
   * never collide with a previously registered username.
   * @param {string} baseUsername
   * @returns {string} - The unique username that was entered
   */
  async enterUniqueUsername(baseUsername) {
    const uniqueUsername = `${baseUsername}_${Date.now()}`;
    await this.fill(this.locators.signUpUsernameInput, uniqueUsername);
    return uniqueUsername;
  }

  /**
   * Enter sign-up password
   * @param {string} password
   */
  async enterPassword(password) {
    await this.fill(this.locators.signUpPasswordInput, password);
  }

  /**
   * Click the Sign up submit button
   */
  async clickSignUp() {
    await this.click(this.locators.signUpSubmitButton);
  }

  /**
   * Check whether the "Log in" link is still visible in the navigation bar
   * @returns {boolean}
   */
  async isLoginLinkVisible() {
    return await this.isVisible(this.locators.navLoginLink);
  }

  /**
   * Check whether a logged-in username is displayed in the navigation bar
   * @returns {boolean}
   */
  async isLoggedInUsernameVisible() {
    return await this.isVisible(this.locators.navLoggedInUsername);
  }
}

module.exports = SignUpPage;
