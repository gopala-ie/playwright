import { Page, Locator } from 'playwright';
import { BasePage } from '../BasePage';

export class RequestQPage extends BasePage {
  readonly requestQueueTable: Locator;
  readonly requestRows: Locator;
  readonly statusFilter: Locator;
  readonly priorityFilter: Locator;
  readonly agentFilter: Locator;
  readonly dateFromFilter: Locator;
  readonly dateToFilter: Locator;
  readonly applyFilterButton: Locator;
  readonly clearFilterButton: Locator;
  readonly processRequestButton: Locator;
  readonly rejectRequestButton: Locator;
  readonly requestDetailsPanel: Locator;
  readonly requestIdColumn: Locator;
  readonly statusBadge: Locator;
  readonly assignToMeButton: Locator;
  readonly refreshButton: Locator;

  constructor(page: Page) {
    super(page);
    this.requestQueueTable  = page.locator('[data-testid="request-queue-table"], .request-queue-table, table#requestQueue');
    this.requestRows        = page.locator('[data-testid="request-row"], .request-queue-table tbody tr');
    this.statusFilter       = page.locator('[data-testid="status-filter"], select#statusFilter, select[name="status"]');
    this.priorityFilter     = page.locator('[data-testid="priority-filter"], select#priorityFilter, select[name="priority"]');
    this.agentFilter        = page.locator('[data-testid="agent-filter"], select#agentFilter, input[name="agent"]');
    this.dateFromFilter     = page.locator('[data-testid="date-from"], input#dateFrom, input[name="dateFrom"]');
    this.dateToFilter       = page.locator('[data-testid="date-to"], input#dateTo, input[name="dateTo"]');
    this.applyFilterButton  = page.locator('[data-testid="apply-filter-btn"], button:has-text("Apply"), button:has-text("Filter")');
    this.clearFilterButton  = page.locator('[data-testid="clear-filter-btn"], button:has-text("Clear")');
    this.processRequestButton = page.locator('[data-testid="process-request-btn"], button:has-text("Process")');
    this.rejectRequestButton  = page.locator('[data-testid="reject-request-btn"], button:has-text("Reject")');
    this.requestDetailsPanel  = page.locator('[data-testid="request-details"], .request-details-panel');
    this.requestIdColumn    = page.locator('[data-testid="request-id"], td.request-id');
    this.statusBadge        = page.locator('[data-testid="status-badge"], .status-badge');
    this.assignToMeButton   = page.locator('[data-testid="assign-to-me-btn"], button:has-text("Assign to Me")');
    this.refreshButton      = page.locator('[data-testid="refresh-btn"], button:has-text("Refresh"), button[aria-label="Refresh"]');
  }

  async getQueueCount(): Promise<number> {
    return this.requestRows.count();
  }

  async filterByStatus(status: string): Promise<void> {
    await this.selectDropdownByLabel(this.statusFilter, status);
    await this.clickAndWait(this.applyFilterButton);
  }

  async filterByPriority(priority: string): Promise<void> {
    await this.selectDropdownByLabel(this.priorityFilter, priority);
    await this.clickAndWait(this.applyFilterButton);
  }

  async filterByDateRange(from: string, to: string): Promise<void> {
    await this.fillField(this.dateFromFilter, from);
    await this.fillField(this.dateToFilter, to);
    await this.clickAndWait(this.applyFilterButton);
  }

  async openRequestByIndex(index: number): Promise<void> {
    await this.requestRows.nth(index).click();
    await this.waitForPageLoad();
  }

  async processRequest(): Promise<void> {
    await this.clickAndWait(this.processRequestButton);
  }

  async rejectRequest(): Promise<void> {
    await this.clickAndWait(this.rejectRequestButton);
  }

  async clearFilters(): Promise<void> {
    await this.clickAndWait(this.clearFilterButton);
  }

  async refreshQueue(): Promise<void> {
    await this.clickAndWait(this.refreshButton);
  }

  async getStatusOfRequest(index: number): Promise<string> {
    return this.getElementText(this.requestRows.nth(index).locator('.status-badge, [data-testid="status-badge"]'));
  }
}
