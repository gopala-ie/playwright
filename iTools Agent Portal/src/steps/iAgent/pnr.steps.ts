import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { CustomWorld } from '../../support/world';
import { PNRPage } from '../../pages/iAgent/PNRPage';

let pnrPage: PNRPage;

Given('I navigate to the PNR tab', async function (this: CustomWorld) {
  pnrPage = new PNRPage(this.page);
  await this.page.click('[data-testid="tab-pnr"], .nav-tabs a:has-text("PNR"), .iagent-tabs a:has-text("PNR"), li:has-text("PNR") a');
  await pnrPage.waitForPageLoad();
});

When('I enter the PNR {string}', async function (this: CustomWorld, pnr: string) {
  await pnrPage.fillField(pnrPage.pnrInput, pnr);
});

When('I enter the last name {string}', async function (this: CustomWorld, lastName: string) {
  await pnrPage.fillField(pnrPage.lastNameInput, lastName);
});

When('I click Retrieve', async function (this: CustomWorld) {
  await pnrPage.clickAndWait(pnrPage.retrieveButton);
});

When('I click the Cancel Booking button', async function (this: CustomWorld) {
  await pnrPage.clickAndWait(pnrPage.cancelButton);
});

Then('the PNR details should be displayed', async function (this: CustomWorld) {
  const visible = await pnrPage.isPNRDetailsVisible();
  expect(visible).toBeTruthy();
});

Then('the booking reference should be visible', async function (this: CustomWorld) {
  await expect(pnrPage.bookingReferenceLabel).toBeVisible();
});

Then('the passenger list should be visible', async function (this: CustomWorld) {
  await expect(pnrPage.passengerList.first()).toBeVisible();
});

Then('the passenger list should contain at least {int} passenger', async function (this: CustomWorld, count: number) {
  const passengerCount = await pnrPage.getPassengerCount();
  expect(passengerCount).toBeGreaterThanOrEqual(count);
});

Then('the flight segments should contain at least {int} segment', async function (this: CustomWorld, count: number) {
  const segmentCount = await pnrPage.getSegmentCount();
  expect(segmentCount).toBeGreaterThanOrEqual(count);
});

Then('an error message should be displayed', async function (this: CustomWorld) {
  const visible = await pnrPage.isErrorVisible();
  expect(visible).toBeTruthy();
});

Then('the PNR details panel should not be visible', async function (this: CustomWorld) {
  const visible = await pnrPage.isPNRDetailsVisible();
  expect(visible).toBeFalsy();
});

Then('the fare summary should be visible', async function (this: CustomWorld) {
  await expect(pnrPage.fareSummary).toBeVisible();
});

Then('the ticket numbers should be displayed', async function (this: CustomWorld) {
  const count = await pnrPage.getTicketCount();
  expect(count).toBeGreaterThan(0);
});

Then('a cancellation confirmation prompt should appear', async function (this: CustomWorld) {
  const confirmLocator = this.page.locator('.modal, dialog, [role="dialog"], [data-testid="confirm-modal"]');
  await expect(confirmLocator).toBeVisible({ timeout: 10000 });
});

Then('the PNR status should be {string}', async function (this: CustomWorld, status: string) {
  const pnrStatus = await pnrPage.getPNRStatus();
  expect(pnrStatus.toLowerCase()).toContain(status.toLowerCase());
});
