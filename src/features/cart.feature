@Cart @HappyPath @CrossCategory
Feature: Cross-Category Cart - DEMO-TC-101

  @DEMO-TC-101
  Scenario: Verify user can add products from three different categories to cart
    Given User navigates to Demoblaze application
    When User clicks on "categoryPhones" link
    And User waits for product grid to load
    And User clicks on "productSamsungGalaxyS6" link
    And User adds product to cart
    And User navigates to Demoblaze application
    When User clicks on "categoryLaptops" link
    And User waits for product grid to load
    And User clicks on "productMacBookPro" link
    And User adds product to cart
    And User navigates to Demoblaze application
    When User clicks on "categoryMonitors" link
    And User waits for product grid to load
    And User clicks on "productAsusFullHD" link
    And User adds product to cart
    And User clicks on "cartNavLink" link
    And User waits for cart to load
    Then Cart should contain 3 product rows

  @DEMO-TC-102
  Scenario: Verify user can delete a product from the cart
    Given User navigates to Demoblaze application
    When User clicks on "categoryPhones" link
    And User waits for product grid to load
    And User clicks on "productSamsungGalaxyS6" link
    And User adds product to cart
    And User clicks on "cartNavLink" link
    And User waits for cart to load
    Then Cart should contain 1 product rows
    When User deletes product from cart
    Then Cart should be empty

  @DEMO-TC-103
  Scenario: Verify user can complete a purchase with valid order details
    Given User navigates to Demoblaze application
    When User clicks on "categoryPhones" link
    And User waits for product grid to load
    And User clicks on "productSamsungGalaxyS6" link
    And User adds product to cart
    And User clicks on "cartNavLink" link
    And User waits for cart to load
    And User opens place order modal
    And User enters "orderNameField" field value
    And User enters "orderCountryField" field value
    And User enters "orderCityField" field value
    And User enters "orderCardField" field value
    And User enters "orderMonthField" field value
    And User enters "orderYearField" field value
    And User completes the purchase
    Then Order confirmation should be displayed
