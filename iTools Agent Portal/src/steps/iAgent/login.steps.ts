import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { CustomWorld } from '../../support/world';
import { LoginPage } from '../../pages/iAgent/LoginPage';
import { readCSV } from '../../utils/csvReader';

let loginPage: LoginPage;

Given('I navigate to the login page', async function (this: CustomWorld) {
  loginPage = new LoginPage(this.page);
  await loginPage.goto();
});

When('I login with credentials from {string}', async function (this: CustomWorld, csvPath: string) {
  const rows = readCSV(csvPath);
  if (rows.length === 0) throw new Error(`No data found in ${csvPath}`);
  const { username, password } = rows[0];
  if (!username || !password) throw new Error('CSV must have "username" and "password" columns');
  await loginPage.login(username, password);
});

When('I enter username {string}', async function (this: CustomWorld, username: string) {
  await loginPage.enterUsername(username);
});

When('I enter password {string}', async function (this: CustomWorld, password: string) {
  await loginPage.enterPassword(password);
});

When('I click the login button', async function (this: CustomWorld) {
  await loginPage.clickLoginButton();
});

Then('I should be redirected to the welcome page', async function (this: CustomWorld) {
  await this.page.waitForLoadState('domcontentloaded');
  const url = await loginPage.getCurrentUrl();
  expect(url).toContain('welcome');
});

Then('I should see the error message {string}', async function (this: CustomWorld, expectedMessage: string) {
  const actualMessage = await loginPage.getErrorMessage();
  expect(actualMessage.trim()).toBe(expectedMessage);
});
