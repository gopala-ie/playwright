@isearch @iagent
Feature: iAgent - iSearch Tab
  As an iTools agent
  I want to search for available flights via the iSearch tab under iAgent
  So that I can find the best options for travelers

  Background:
    Given I am logged in as an agent
    And I am on the iAgent module
    And I navigate to the iSearch tab

  @smoke
  Scenario: Search for a one-way flight
    When I select trip type "One Way"
    And I enter origin "New York"
    And I enter destination "Los Angeles"
    And I set the departure date to "12/01/2025"
    And I click Search Flights
    Then flight search results should be displayed
    And at least 1 flight should be found

  @smoke
  Scenario: Search for a round-trip flight
    When I select trip type "Round Trip"
    And I enter origin "Chicago"
    And I enter destination "Miami"
    And I set the departure date to "12/15/2025"
    And I set the return date to "12/22/2025"
    And I click Search Flights
    Then flight search results should be displayed
    And at least 1 flight should be found

  Scenario: Search for a flight with no results
    When I select trip type "One Way"
    And I enter origin "New York"
    And I enter destination "Los Angeles"
    And I set the departure date to "01/01/2020"
    And I click Search Flights
    Then no flights available message should be shown

  Scenario: Sort flight results by price
    When I select trip type "One Way"
    And I enter origin "Dallas"
    And I enter destination "Seattle"
    And I set the departure date to "12/10/2025"
    And I click Search Flights
    And I sort results by "Price - Low to High"
    Then the flight results should be sorted by price ascending

  Scenario Outline: Search flights with different cabin classes
    When I select trip type "One Way"
    And I enter origin "Houston"
    And I enter destination "New York"
    And I set the departure date to "12/05/2025"
    And I select cabin class "<cabin>"
    And I click Search Flights
    Then flight search results should be displayed
    Examples:
      | cabin       |
      | Economy     |
      | Business    |
      | First Class |

  @regression
  Scenario: Search multi-city flight
    When I select trip type "Multi City"
    And I enter origin "New York"
    And I enter destination "London"
    And I set the departure date to "11/15/2025"
    And I click Search Flights
    Then flight search results should be displayed
