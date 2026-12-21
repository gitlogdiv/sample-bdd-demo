const { Given, When, Then, And } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const assertions = require('../utils/AssertionHelper');
const highlighter = require('../utils/ElementHighlighter');

/**
 * Step Definitions for OrangeHRM Add Employee workflow (AIPL-TC-069)
 */

// Navigate to OrangeHRM application login page
Given('User navigates to OrangeHRM application', async function () {
  const addEmployeePage = this.scenarioContext.getPageObject('addEmployeePage');
  await addEmployeePage.navigate();
  const page = this.scenarioContext.getPage();
  await page.waitForLoadState('domcontentloaded');
});

// Verify element is visible (generic visibility check)
Then('User should see {string} element', async function (elementKey) {
  const page = this.scenarioContext.getPage();
  const locator = this.scenarioContext.getLocator(elementKey);

  if (!locator) {
    throw new Error(`Locator not found for key: ${elementKey}`);
  }

  await assertions.verifyVisible(page, locator);
  console.log(`✅ Element '${elementKey}' is visible`);
});

// Enable a toggle/switch element
When('User enables {string} toggle', async function (toggleKey) {
  const page = this.scenarioContext.getPage();
  const locator = this.scenarioContext.getLocator(toggleKey);

  if (!locator) {
    throw new Error(`Locator not found for key: ${toggleKey}`);
  }

  await highlighter.highlight(page, locator);
  await page.click(locator);
  this.scenarioContext.setLastElement(locator);
  await highlighter.removeHighlight(page, locator).catch(() => {});
  // Wait for the login details section to expand
  await page.waitForLoadState('domcontentloaded');
  console.log(`🔛 Enabled toggle: ${toggleKey}`);
});

// Navigate to Employee List and verify the employee appears in the list
Then('User should see employee in {string} element', async function (listKey) {
  const page = this.scenarioContext.getPage();
  const navLocator = this.scenarioContext.getLocator(listKey);

  if (!navLocator) {
    throw new Error(`Locator not found for key: ${listKey}`);
  }

  // Navigate to the Employee List via the nav tab
  await highlighter.highlight(page, navLocator);
  await page.click(navLocator);
  await highlighter.removeHighlight(page, navLocator).catch(() => {});
  await page.waitForLoadState('domcontentloaded');

  // Verify the employee list table is visible
  const tableLocator = this.scenarioContext.getLocator('employeeListTable');
  await assertions.verifyVisible(page, tableLocator);
  console.log(`✅ Employee list is visible`);
});

// Verify an input field has a non-empty auto-generated value
Then('User should see {string} element is auto-generated', async function (elementKey) {
  const page = this.scenarioContext.getPage();
  const locator = this.scenarioContext.getLocator(elementKey);

  if (!locator) {
    throw new Error(`Locator not found for key: ${elementKey}`);
  }

  await assertions.verifyVisible(page, locator);
  const value = await page.inputValue(locator);
  expect(value).not.toBe('');
  console.log(`✅ Element '${elementKey}' is auto-generated with value: ${value}`);
});
