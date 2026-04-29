import { Page, Locator } from 'playwright';
import { BasePage } from '../BasePage';

export class PNRPage extends BasePage {
  readonly pnrInput: Locator;
  readonly lastNameInput: Locator;
  readonly retrieveButton: Locator;
  readonly pnrDetailsPanel: Locator;
  readonly passengerList: Locator;
  readonly flightSegmentList: Locator;
  readonly pnrStatusBadge: Locator;
  readonly bookingReferenceLabel: Locator;
  readonly cancelButton: Locator;
  readonly modifyButton: Locator;
  readonly reissueButton: Locator;
  readonly refundButton: Locator;
  readonly addOssiButton: Locator;
  readonly pnrRemarks: Locator;
  readonly ticketNumbers: Locator;
  readonly fareSummary: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.pnrInput             = page.locator('[data-testid="pnr-input"], #pnrNumber, input[name="pnr"], input[placeholder*="PNR"]');
    this.lastNameInput        = page.locator('[data-testid="last-name-input"], #lastName, input[name="lastName"]');
    this.retrieveButton       = page.locator('[data-testid="retrieve-pnr-btn"], button:has-text("Retrieve"), button:has-text("Search PNR")');
    this.pnrDetailsPanel      = page.locator('[data-testid="pnr-details"], .pnr-details-container, #pnrDetails');
    this.passengerList        = page.locator('[data-testid="passenger-list"], .passenger-list tbody tr, .passenger-item');
    this.flightSegmentList    = page.locator('[data-testid="flight-segments"], .flight-segments tbody tr, .segment-item');
    this.pnrStatusBadge       = page.locator('[data-testid="pnr-status"], .pnr-status-badge, .booking-status');
    this.bookingReferenceLabel = page.locator('[data-testid="booking-reference"], .booking-ref, span.pnr-ref');
    this.cancelButton         = page.locator('[data-testid="cancel-pnr-btn"], button:has-text("Cancel Booking")');
    this.modifyButton         = page.locator('[data-testid="modify-pnr-btn"], button:has-text("Modify")');
    this.reissueButton        = page.locator('[data-testid="reissue-btn"], button:has-text("Reissue")');
    this.refundButton         = page.locator('[data-testid="refund-btn"], button:has-text("Refund")');
    this.addOssiButton        = page.locator('[data-testid="add-ossi-btn"], button:has-text("Add OSSI")');
    this.pnrRemarks           = page.locator('[data-testid="pnr-remarks"], .remarks-section, textarea[name="remarks"]');
    this.ticketNumbers        = page.locator('[data-testid="ticket-numbers"], .ticket-number-list, .ticket-item');
    this.fareSummary          = page.locator('[data-testid="fare-summary"], .fare-summary-panel, .fare-breakdown');
    this.errorMessage         = page.locator('[data-testid="error-message"], .error-alert, .pnr-error');
  }

  async retrievePNR(pnr: string, lastName?: string): Promise<void> {
    await this.fillField(this.pnrInput, pnr);
    if (lastName) await this.fillField(this.lastNameInput, lastName);
    await this.clickAndWait(this.retrieveButton);
  }

  async getPNRStatus(): Promise<string> {
    return this.getElementText(this.pnrStatusBadge);
  }

  async getPassengerCount(): Promise<number> {
    return this.passengerList.count();
  }

  async getSegmentCount(): Promise<number> {
    return this.flightSegmentList.count();
  }

  async getBookingReference(): Promise<string> {
    return this.getElementText(this.bookingReferenceLabel);
  }

  async getTicketCount(): Promise<number> {
    return this.ticketNumbers.count();
  }

  async isPNRDetailsVisible(): Promise<boolean> {
    return this.isVisible(this.pnrDetailsPanel);
  }

  async isErrorVisible(): Promise<boolean> {
    return this.isVisible(this.errorMessage);
  }

  async getErrorMessage(): Promise<string> {
    return this.getElementText(this.errorMessage);
  }
}
