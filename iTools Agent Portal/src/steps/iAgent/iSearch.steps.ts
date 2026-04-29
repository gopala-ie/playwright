import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { CustomWorld } from '../../support/world';
import { ISearchPage } from '../../pages/iAgent/ISearchPage';

let iSearchPage: ISearchPage;

Given('I navigate to the iSearch tab', async function (this: CustomWorld) {
  iSearchPage = new ISearchPage(this.page);
  await this.page.click('[data-testid="tab-isearch"], .nav-tabs a:has-text("iSearch"), .iagent-tabs a:has-text("iSearch"), li:has-text("iSearch") a');
  await iSearchPage.waitForPageLoad();
});

When('I select trip type {string}', async function (this: CustomWorld, tripType: string) {
  const typeMap: Record<string, 'oneway' | 'roundtrip' | 'multicity'> = {
    'One Way': 'oneway',
    'Round Trip': 'roundtrip',
    'Multi City': 'multicity'
  };
  await iSearchPage.selectTripType(typeMap[tripType] ?? 'oneway');
});

When('I enter origin {string}', async function (this: CustomWorld, city: string) {
  await iSearchPage.enterOrigin(city);
});

When('I enter destination {string}', async function (this: CustomWorld, city: string) {
  await iSearchPage.enterDestination(city);
});

When('I set the departure date to {string}', async function (this: CustomWorld, date: string) {
  await iSearchPage.setDepartureDate(date);
});

When('I set the return date to {string}', async function (this: CustomWorld, date: string) {
  await iSearchPage.setReturnDate(date);
});

When('I select cabin class {string}', async function (this: CustomWorld, cabin: string) {
  await iSearchPage.selectCabinClass(cabin);
});

When('I click Search Flights', async function (this: CustomWorld) {
  await iSearchPage.searchFlights();
});

When('I sort results by {string}', async function (this: CustomWorld, option: string) {
  await iSearchPage.sortResults(option);
});

Then('flight search results should be displayed', async function (this: CustomWorld) {
  await expect(iSearchPage.searchResults).toBeVisible({ timeout: 30000 });
});

Then('at least {int} flight should be found', async function (this: CustomWorld, count: number) {
  const resultCount = await iSearchPage.getFlightResultCount();
  expect(resultCount).toBeGreaterThanOrEqual(count);
});

Then('no flights available message should be shown', async function (this: CustomWorld) {
  const noFlights = await iSearchPage.isNoFlightsVisible();
  expect(noFlights).toBeTruthy();
});

Then('the flight results should be sorted by price ascending', async function (this: CustomWorld) {
  const priceLocators = await this.page.locator('.flight-price, [data-testid="flight-price"]').allTextContents();
  const prices = priceLocators.map(p => parseFloat(p.replace(/[^0-9.]/g, ''))).filter(p => !isNaN(p));
  for (let i = 1; i < prices.length; i++) {
    expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
  }
});
