Feature: Booking Creation
  Create a new booking for a room. This test is atomic — it first discovers
  a valid roomid from the room inventory, then creates a booking using that ID.

  Background:
    * url baseUrl

  Scenario: POST /booking creates a new booking successfully
    Given path '/room'
    When method get
    Then status 200
    * def rooms = response.rooms
    * assert rooms.length > 0
    * def roomId = rooms[0].roomid
    * def LocalDate = Java.type('java.time.LocalDate')
    * def Random = Java.type('java.util.Random')
    * def randomOffset = new Random().nextInt(60) + 10
    * def checkin = LocalDate.now().plusDays(randomOffset).toString()
    * def checkout = LocalDate.now().plusDays(randomOffset + 2).toString()

    Given path '/booking'
    And header Content-Type = 'application/json'
    And request
      """
      {
        "roomid": #(roomId),
        "firstname": "James",
        "lastname": "Brown",
        "depositpaid": true,
        "email": "james.brown@test.com",
        "phone": "01234567890",
        "bookingdates": {
          "checkin": "#(checkin)",
          "checkout": "#(checkout)"
        }
      }
      """
    When method post
    Then status 201

    # Validate the response contains a booking ID (numeric)
    And match response.bookingid == '#number'

    # Validate the booking details echo back correctly
    And match response.firstname == 'James'
    And match response.lastname == 'Brown'
    And match response.depositpaid == true
    And match response.bookingdates contains { checkin: '#string', checkout: '#string' }
