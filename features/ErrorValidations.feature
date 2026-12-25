Feature: Ecommerce Validations
@InvalidLogin
Scenario Outline: Placing the Order
    Given a login to Ecommerce2 application with "anshika@gmail.com" and "Iamking@000"
    Then Verify Error message is displayed

    Examples:
    | username             |  password     |
    | anshika@gmail.com    |  Iamking@000  |
    | hello@12.com         |  Samp@123     |