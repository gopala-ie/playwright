@login
Feature: Login to iTools Agent Portal

  # ─────────────────────────────────────────
  # POSITIVE SCENARIO
  # ─────────────────────────────────────────

  Scenario: Successful login with valid credentials
    Given I navigate to the login page
    When I login with credentials from "testdata/login.csv"
    Then I should be redirected to the welcome page

  # ─────────────────────────────────────────
  # NEGATIVE SCENARIOS
  # ─────────────────────────────────────────

  Scenario: Login with empty username
    Given I navigate to the login page
    When I enter username ""
    And I enter password "yana1234"
    And I click the login button
    Then I should see the error message "Username required"

  Scenario: Login with empty password
    Given I navigate to the login page
    When I enter username "manoj.p@it.indianeagle.com"
    And I enter password ""
    And I click the login button
    Then I should see the error message "Password required"

  Scenario: Login with both username and password empty
    Given I navigate to the login page
    When I enter username ""
    And I enter password ""
    And I click the login button
    Then I should see the error message "Please enter login details"

  Scenario Outline: Login with invalid credentials
    Given I navigate to the login page
    When I enter username "<username>"
    And I enter password "<password>"
    And I click the login button
    Then I should see the error message "Entered username or password is incorrect"

    Examples:
      | username                      | password      |
      | invalid@test.com              | wrongpassword |
      | manoj.p@it.indianeagle.com    | wrongpassword |
      | unknown@domain.com            | yana1234      |
