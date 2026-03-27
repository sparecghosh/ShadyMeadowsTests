Feature: Room Inventory
  Retrieve the list of available rooms and validate the response structure,
  data types, and that room pricing is correct.

  Background:
    * url baseUrl

  Scenario: GET /room returns a valid room inventory
    Given path '/room'
    When method get
    Then status 200

    And match response.rooms == '#[]'
    And match response.rooms == '#[_ > 0]'
    And match each response.rooms contains { roomid: '#number', roomName: '#string', type: '#string', roomPrice: '#number' }

    * def roomsWithPrice = karate.filter(response.rooms, function(room){ return room.roomPrice > 0 })
    * assert roomsWithPrice.length > 0
