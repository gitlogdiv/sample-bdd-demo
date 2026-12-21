@Contact @Regression
Feature: Contact Us - User Message Submission
  As a website visitor
  I want to send a message to the site administrators via the Contact modal
  So that I can get more information about products

  Background:
    Given User navigates to Demoblaze application

  @Smoke @StateTransition @AIPL-TC-165
  Scenario: Verify accepting the confirmation alert automatically closes the modal
    When User clicks on "contact" link
    And User enters "contactEmailInput" field value
    And User enters "contactNameInput" field value
    And User enters "contactMessageInput" field value
    And User clicks on "contactModalSendButton" button
    Then User should see alert with "contactConfirmation" message
    And User should not see "contactModal" element
