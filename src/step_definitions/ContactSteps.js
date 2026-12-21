const { Then } = require('@cucumber/cucumber');
const assertions = require('../utils/AssertionHelper');

/**
 * Step Definitions for Demoblaze Contact Us module (AIPL-TC-165)
 */

// Verify element is NOT visible (generic negative visibility check)
Then('User should not see {string} element', async function (elementKey) {
  const page = this.scenarioContext.getPage();
  const locator = this.scenarioContext.getLocator(elementKey);

  if (!locator) {
    throw new Error(`Locator not found for key: ${elementKey}`);
  }

  await assertions.verifyNotVisible(page, locator);
  console.log(`✅ Element '${elementKey}' is not visible`);
});
