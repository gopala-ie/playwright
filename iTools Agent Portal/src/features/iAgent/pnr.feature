@pnr @iagent
Feature: iAgent - PNR Tab
  As an iTools agent
  I want to retrieve and manage PNR records via the PNR tab under iAgent
  So that I can assist travelers with their bookings

  Background:
    Given I am logged in as an agent
    And I am on the iAgent module
    And I navigate to the PNR tab

  @smoke
  Scenario: Retrieve a valid PNR
    When I enter the PNR "ABC123"
    And I click Retrieve
    Then the PNR details should be displayed
    And the booking reference should be visible

  @smoke
  Scenario: Retrieve PNR with last name verification
    When I enter the PNR "XYZ789"
    And I enter the last name "Smith"
    And I click Retrieve
    Then the PNR details should be displayed
    And the passenger list should be visible

  Scenario: Retrieve PNR shows passenger details
    When I enter the PNR "DEF456"
    And I click Retrieve
    Then the PNR details should be displayed
    And the passenger list should contain at least 1 passenger
    And the flight segments should contain at least 1 segment

  Scenario: Retrieve PNR with invalid PNR number
    When I enter the PNR "INVALID999"
    And I click Retrieve
    Then an error message should be displayed
    And the PNR details panel should not be visible

  Scenario: View fare summary of a PNR
    When I enter the PNR "GHI321"
    And I click Retrieve
    Then the PNR details should be displayed
    And the fare summary should be visible

  Scenario: View ticket numbers for a PNR
    When I enter the PNR "JKL654"
    And I click Retrieve
    Then the PNR details should be displayed
    And the ticket numbers should be displayed

  @regression
  Scenario: Cancel a booking via PNR
    When I enter the PNR "MNO987"
    And I click Retrieve
    Then the PNR details should be displayed
    When I click the Cancel Booking button
    Then a cancellation confirmation prompt should appear

  @regression
  Scenario: Verify PNR status is Confirmed
    When I enter the PNR "PQR111"
    And I click Retrieve
    Then the PNR details should be displayed
    And the PNR status should be "Confirmed"

  Scenario Outline: Retrieve multiple PNRs
    When I enter the PNR "<pnr>"
    And I click Retrieve
    Then the PNR details should be displayed
    Examples:
      | pnr    |
      | ABC123 |
      | DEF456 |
      | GHI321 |
