Feature: Ecommerce Validations
@Regression
Scenario: Placing the Order
    Given a login to Ecommerce application with "anshika@gmail.com" and "Iamking@000"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 4" is displayed in the Cart
    When Enter Valid Details and Place the Order
    Then Verify Order is present in the OrderHistory

@Validation
Scenario Outline: Placing the Order
    Given a login to Ecommerce2 application with "anshika@gmail.com" and "Iamking@000"
    Then Verify Error message is displayed

    Examples:
    | username             |  password     |
    | anshika@gmail.com    |  Iamking@000  |
