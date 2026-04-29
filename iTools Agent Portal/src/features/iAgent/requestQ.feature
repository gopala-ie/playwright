@requestq @iagent
Feature: iAgent - RequestQ Tab
  As an iTools agent
  I want to manage the request queue via the RequestQ tab under iAgent
  So that I can process and track agent requests efficiently

  Background:
    Given I am logged in as an agent
    And I am on the iAgent module
    And I navigate to the RequestQ tab

  @smoke
  Scenario: View the request queue
    Then the request queue table should be displayed
    And the queue should contain at least 1 request

  @smoke
  Scenario: Filter requests by status
    When I filter requests by status "Pending"
    Then all visible requests should have status "Pending"

  Scenario: Filter requests by priority
    When I filter requests by priority "High"
    Then all visible requests should have priority "High"

  Scenario: Filter requests by date range
    When I filter requests from "01/01/2024" to "12/31/2024"
    Then the filtered request results should be displayed

  Scenario: Open a request from the queue
    When I open the first request in the queue
    Then the request details panel should be visible
    And the request ID should be displayed

  @regression
  Scenario: Process a pending request
    When I filter requests by status "Pending"
    And I open the first request in the queue
    And I click the Process button
    Then the request status should change to "Processing"

  @regression
  Scenario: Reject a pending request
    When I filter requests by status "Pending"
    And I open the first request in the queue
    And I click the Reject button
    Then the request status should change to "Rejected"

  Scenario: Clear applied filters
    When I filter requests by status "Pending"
    And I clear the filters
    Then all requests should be visible in the queue

  Scenario: Refresh the request queue
    When I click the Refresh button
    Then the request queue should reload successfully

  Scenario Outline: Filter by multiple status types
    When I filter requests by status "<status>"
    Then all visible requests should have status "<status>"
    Examples:
      | status     |
      | Pending    |
      | Processing |
      | Completed  |
      | Rejected   |
