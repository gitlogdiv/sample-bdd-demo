const { When, Then } = require('@cucumber/cucumber');
const assertions = require('../utils/AssertionHelper');
const highlighter = require('../utils/ElementHighlighter');

/**
 * Step Definitions for the Sign Up module.
 * Reuses the generic "clicks on {string} link/button", "enters {string} field value",
 * "should see {string} modal", "{string} modal should be closed", and
 * "should see alert with {string} message" steps registered globally in
 * LoginSteps.js / ContactSteps.js.
 */

// Enters a unique username so repeated test runs never collide with a
// previously registered username. Base value comes from test data;
// a timestamp is appended at runtime — never hardcoded here.
When('User enters a unique username for {string} field', async function (fieldKey) {
  const page = this.scenarioContext.getPage();
  const locator = this.scenarioContext.getLocator(fieldKey);
  const baseUsername = this.scenarioContext.getTestDataValue(fieldKey);

  if (!locator) {
    throw new Error(`Locator not found for key: ${fieldKey}`);
  }
  if (!baseUsername) {
    throw new Error(`No test data found for key: ${fieldKey}`);
  }

  const uniqueUsername = `${baseUsername}_${Date.now()}`;

  await highlighter.highlight(page, locator);
  await page.fill(locator, uniqueUsername);
  this.scenarioContext.setLastElement(locator);
  await highlighter.removeHighlight(page, locator).catch(() => {});
  this.scenarioContext.setContextData('signUpUsername', uniqueUsername);
  console.log(`✏️  Entered unique username for '${fieldKey}': ${uniqueUsername}`);
});

// Generic step to verify an element is visible in the navigation bar using its locator key
Then('{string} should be visible in the navigation bar', async function (elementKey) {
  const page = this.scenarioContext.getPage();
  const locator = this.scenarioContext.getLocator(elementKey);

  if (!locator) {
    throw new Error(`Locator not found for key: ${elementKey}`);
  }

  await assertions.verifyVisible(page, locator);
  console.log(`✅ '${elementKey}' is visible in the navigation bar`);
});

// Generic step to verify an element is NOT displayed in the navigation bar using its locator key
Then('{string} should not be displayed in the navigation bar', async function (elementKey) {
  const page = this.scenarioContext.getPage();
  const locator = this.scenarioContext.getLocator(elementKey);

  if (!locator) {
    throw new Error(`Locator not found for key: ${elementKey}`);
  }

  await assertions.verifyNotVisible(page, locator);
  console.log(`✅ '${elementKey}' is not displayed in the navigation bar`);
});
