@SignUp @Regression
Feature: Sign Up - New User Registration
  As a website visitor
  I want to sign up for a new account
  So that I can access DemoBlaze features

  Background:
    Given User navigates to Demoblaze application

  @AIPL-TC-031 @signup @demoblaze @authentication @login-state
  Scenario: Automated - AIPL-TC-031: Verify user is not automatically logged in after successful sign up
    When User clicks on "signUpNavLink" link
    Then User should see "signUpModal" modal
    When User enters a unique username for "signUpUsernameInput" field
    And User enters "signUpPasswordInput" field value
    And User clicks on "signUpSubmitButton" button
    Then User should see alert with "signUpAlertMessage" message
    And "signUpModal" modal should be closed
    And "navLoginLink" should be visible in the navigation bar
    And "navLoggedInUsername" should not be displayed in the navigation bar
