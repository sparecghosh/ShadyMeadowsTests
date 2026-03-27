Feature: Branding Verification
  Validate that the B&B branding information (name, contact details, and descriptions)
  is returning correctly from the branding microservice.

  Background:
    * url baseUrl

  Scenario: GET /branding returns correct branding information
    Given path '/branding'
    When method get
    Then status 200

    And match response.name == 'Shady Meadows B&B'
    And match response.contact.email == '#regex ^[\\w.%+-]+@[\\w.-]+\\.[a-zA-Z]{2,}$'
    And match response.description == '#string'
    And match response.logoUrl == '#string'
    And match response.map == '#notnull'
    
    And match response.contact.name == '#string'
    And match response.contact.phone == '#string'
    And match response.address == '#notnull'
    And match response.address.line1 == '#string'
