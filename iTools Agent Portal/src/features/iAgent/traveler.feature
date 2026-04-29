@traveler @iagent
Feature: iAgent - Traveler Tab

  Scenario: Traveler search and selection workflow
    Given I am logged in as an agent
    And I am on the iAgent module
    And I navigate to the Traveler tab
    When I search for traveler from "testdata/customers.csv"
    Then the traveler search results should be displayed
    When I search and select traveler from "testdata/customers.csv"
    And I go back to the traveler tab
    When I search for traveler "ZZZZUNKNOWNTRAVELER9999"
    Then no traveler results should be found
