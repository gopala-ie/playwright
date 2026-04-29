import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { CustomWorld } from '../../support/world';
import { TravelerPage } from '../../pages/iAgent/TravelerPage';
import { readCSV } from '../../utils/csvReader';

let travelerPage: TravelerPage;

Given('I navigate to the Traveler tab', async function (this: CustomWorld) {
  travelerPage = new TravelerPage(this.page);
  const frame = await travelerPage.getFrame();
  await travelerPage.closeMissedCallPanel();
  await travelerPage.handleSaveDialogIfPresent();
  const isActive = await travelerPage.isTravellerTabSelected();
  if (!isActive) {
    await frame.locator('#TravelerId').click();
  }
  await travelerPage.waitForPageLoad();
});

Given('I go back to the traveler tab', async function (this: CustomWorld) {
  await travelerPage.navigateBackToTravelerTab();
});

When('I search for traveler {string}', async function (this: CustomWorld, query: string) {
  await travelerPage.searchTraveler(query);
});

When('I search for traveler from {string}', async function (this: CustomWorld, csvPath: string) {
  const rows = readCSV(csvPath);
  if (rows.length === 0) throw new Error(`No data found in ${csvPath}`);
  const { searchName } = rows[0];
  if (!searchName) throw new Error('customers.csv must have a "searchName" column');
  await travelerPage.searchTraveler(searchName);
});

When('I search and select traveler from {string}', async function (this: CustomWorld, csvPath: string) {
  const rows = readCSV(csvPath);
  if (rows.length === 0) throw new Error(`No data found in ${csvPath}`);
  const { searchName, email } = rows[0];
  if (!searchName || !email) throw new Error('customers.csv must have "searchName" and "email" columns');
  await travelerPage.searchTraveler(searchName);
  await travelerPage.selectTravellerByEmail(email);
  await travelerPage.clickProceed();
});

When('I select the first traveler from results', async function (this: CustomWorld) {
  await travelerPage.selectTravelerByIndex(0);
});

When('I click the Edit button', async function (this: CustomWorld) {
  await travelerPage.clickAndWait(travelerPage.editTravelerButton);
});

When('I update the phone number to {string}', async function (this: CustomWorld, phone: string) {
  await travelerPage.fillField(travelerPage.travelerPhoneField, phone);
});

When('I save the traveler', async function (this: CustomWorld) {
  await travelerPage.saveTraveler();
});

When('I click Add New Traveler', async function (this: CustomWorld) {
  await this.page.click('button:has-text("Add Traveler"), button:has-text("New Traveler"), a:has-text("Add Traveler")');
  await travelerPage.waitForPageLoad();
});

When('I fill in the traveler form with:', async function (this: CustomWorld, dataTable: DataTable) {
  const data = dataTable.rowsHash();
  await travelerPage.fillTravelerForm(data.name, data.email, data.phone, data.passport);
});

Then('the traveler search results should be displayed', async function (this: CustomWorld) {
  await expect(travelerPage.travelerResults.first()).toBeVisible();
});

Then('the results should contain {string}', async function (this: CustomWorld, name: string) {
  const count = await travelerPage.getResultCount();
  expect(count).toBeGreaterThan(0);
  const pageContent = await this.page.textContent('body');
  expect(pageContent).toContain(name);
});

Then('at least {int} result should be shown', async function (this: CustomWorld, count: number) {
  const resultCount = await travelerPage.getResultCount();
  expect(resultCount).toBeGreaterThanOrEqual(count);
});

Then('the traveler details panel should be visible', async function (this: CustomWorld) {
  const visible = await travelerPage.isTravelerDetailsVisible();
  expect(visible).toBeTruthy();
});

Then('the traveler name should be displayed', async function (this: CustomWorld) {
  await expect(travelerPage.travelerNameField).toBeVisible();
});

Then('no traveler results should be found', async function (this: CustomWorld) {
  const noResults = await travelerPage.isNoResultsVisible();
  const resultCount = await travelerPage.getResultCount();
  expect(noResults || resultCount === 0).toBeTruthy();
});

Then('a success message should be displayed', async function (this: CustomWorld) {
  const successLocator = this.page.locator('.success-alert, .toast-success, [data-testid="success-message"], .alert-success');
  await expect(successLocator).toBeVisible({ timeout: 10000 });
});

Then('the new traveler should appear in search results', async function (this: CustomWorld) {
  await travelerPage.searchTraveler('Test Traveler');
  const count = await travelerPage.getResultCount();
  expect(count).toBeGreaterThan(0);
});
