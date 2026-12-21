Feature: Add New Employee to OrangeHRM
@AIPL-TC-069 @addemp @HappyPath @Regression
  Scenario: E2E Add Employee with Login Credentials - Happy Path
    Given User navigates to OrangeHRM application
    And User enters "adminUsername" field value
    And User enters "adminPassword" field value
    When User clicks on "adminLoginButton" button
    Then User should see "dashboard" element
    When User clicks on "pimMenu" link
    Then User should see "employeeList" element
    When User clicks on "addEmployee" link
    Then User should see "addEmployeeForm" element
    And User enters "firstName" field value
    And User enters "middleName" field value
    And User enters "lastName" field value
    And User enables "createLoginDetails" toggle
    And User enters "employeeUsername" field value
    And User enters "employeePassword" field value
    And User enters "confirmPassword" field value
    When User clicks on "saveButton" button
    Then User should see "successMessage" element
    And User should see employee in "employeeList" element

  @AIPL-TC-071 @AddEmployee @StateTransition
  Scenario: Verify Employee ID is Auto-Generated on Add Employee Form
    Given User navigates to OrangeHRM application
    And User enters "adminUsername" field value
    And User enters "adminPassword" field value
    When User clicks on "adminLoginButton" button
    Then User should see "dashboard" element
    When User clicks on "pimMenu" link
    And User clicks on "addEmployee" link
    Then User should see "addEmployeeForm" element
    And User should see "employeeId" element is auto-generated
