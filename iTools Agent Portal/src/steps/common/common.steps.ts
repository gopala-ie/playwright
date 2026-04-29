import { Given } from '@cucumber/cucumber';
import { CustomWorld } from '../../support/world';
import { LoginPage } from '../../pages/iAgent/LoginPage';
import { readCSV } from '../../utils/csvReader';

Given('I am logged in as an agent', async function (this: CustomWorld) {
  const rows = readCSV('testdata/login.csv');
  if (rows.length === 0) throw new Error('No credentials found in testdata/login.csv');

  const { username, password } = rows[0];
  if (!username || !password) throw new Error('login.csv must have "username" and "password" columns');

  const loginPage = new LoginPage(this.page);
  await loginPage.goto();
  await loginPage.login(username, password);
  await this.page.waitForLoadState('domcontentloaded');
});

Given('I am on the iAgent module', async function (this: CustomWorld) {
  // iAgent is the default landing page after login — just wait for the iframe
  await this.page.waitForSelector('iframe#test', { timeout: 30000 });
});
