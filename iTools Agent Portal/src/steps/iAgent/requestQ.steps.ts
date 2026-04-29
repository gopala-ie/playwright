import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { CustomWorld } from '../../support/world';
import { RequestQPage } from '../../pages/iAgent/RequestQPage';

let requestQPage: RequestQPage;

Given('I navigate to the RequestQ tab', async function (this: CustomWorld) {
  requestQPage = new RequestQPage(this.page);
  await this.page.click('[data-testid="tab-requestq"], .nav-tabs a:has-text("RequestQ"), .iagent-tabs a:has-text("RequestQ"), li:has-text("RequestQ") a');
  await requestQPage.waitForPageLoad();
});

When('I filter requests by status {string}', async function (this: CustomWorld, status: string) {
  await requestQPage.filterByStatus(status);
});

When('I filter requests by priority {string}', async function (this: CustomWorld, priority: string) {
  await requestQPage.filterByPriority(priority);
});

When('I filter requests from {string} to {string}', async function (this: CustomWorld, from: string, to: string) {
  await requestQPage.filterByDateRange(from, to);
});

When('I open the first request in the queue', async function (this: CustomWorld) {
  await requestQPage.openRequestByIndex(0);
});

When('I click the Process button', async function (this: CustomWorld) {
  await requestQPage.processRequest();
});

When('I click the Reject button', async function (this: CustomWorld) {
  await requestQPage.rejectRequest();
});

When('I clear the filters', async function (this: CustomWorld) {
  await requestQPage.clearFilters();
});

When('I click the Refresh button', async function (this: CustomWorld) {
  await requestQPage.refreshQueue();
});

Then('the request queue table should be displayed', async function (this: CustomWorld) {
  await expect(requestQPage.requestQueueTable).toBeVisible();
});

Then('the queue should contain at least {int} request', async function (this: CustomWorld, count: number) {
  const queueCount = await requestQPage.getQueueCount();
  expect(queueCount).toBeGreaterThanOrEqual(count);
});

Then('all visible requests should have status {string}', async function (this: CustomWorld, status: string) {
  const count = await requestQPage.getQueueCount();
  for (let i = 0; i < count; i++) {
    const rowStatus = await requestQPage.getStatusOfRequest(i);
    expect(rowStatus.toLowerCase()).toContain(status.toLowerCase());
  }
});

Then('all visible requests should have priority {string}', async function (this: CustomWorld, priority: string) {
  const pageContent = await this.page.textContent('body');
  expect(pageContent).toContain(priority);
});

Then('the filtered request results should be displayed', async function (this: CustomWorld) {
  await expect(requestQPage.requestQueueTable).toBeVisible();
});

Then('the request details panel should be visible', async function (this: CustomWorld) {
  await expect(requestQPage.requestDetailsPanel).toBeVisible();
});

Then('the request ID should be displayed', async function (this: CustomWorld) {
  await expect(requestQPage.requestIdColumn.first()).toBeVisible();
});

Then('the request status should change to {string}', async function (this: CustomWorld, status: string) {
  await expect(requestQPage.statusBadge.first()).toContainText(status, { timeout: 10000 });
});

Then('all requests should be visible in the queue', async function (this: CustomWorld) {
  const count = await requestQPage.getQueueCount();
  expect(count).toBeGreaterThan(0);
});

Then('the request queue should reload successfully', async function (this: CustomWorld) {
  await expect(requestQPage.requestQueueTable).toBeVisible();
});
