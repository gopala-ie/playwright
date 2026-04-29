import { Page, Frame, Locator } from 'playwright';

export class TravelerPage {
  private page: Page;
  private frame!: Frame;
  private preProceedUrl: string = '';

  constructor(page: Page) {
    this.page = page;
  }

  // ── Synchronous locator properties (via frameLocator) ─────────────────────
  get editTravelerButton(): Locator {
    return this.page.frameLocator('iframe#test').locator(
      '#editTravelerButton, button:has-text("Edit"), input[value="Edit"]'
    );
  }

  get travelerPhoneField(): Locator {
    return this.page.frameLocator('iframe#test').locator(
      'input[name="mobilePhone"], input[name="phone"], #travelerPhone, input[id*="phone" i]'
    ).first();
  }

  get travelerResults(): Locator {
    return this.page.frameLocator('iframe#test').locator('.controlPanelUserTable_DataRow');
  }

  get travelerNameField(): Locator {
    return this.page.frameLocator('iframe#test').locator(
      'input[name="firstName"], input[name="name"], #travelerName, .traveler-name'
    ).first();
  }

  // ── Close the missed-call panel on the MAIN page ──────────────────────────
  async closeMissedCallPanel(): Promise<void> {
    const toggle = this.page.locator('#callboxToggle');
    try {
      await toggle.waitFor({ state: 'visible', timeout: 5000 });
      await toggle.click();
      await this.page.waitForTimeout(500);
    } catch {
      // Panel not present – nothing to do
    }
  }

  // ── Get (and cache) the iAgentLanding iframe ──────────────────────────────
  async getFrame(): Promise<Frame> {
    await this.page.waitForSelector('iframe#test', { timeout: 30000 });
    const found = this.page.frames().find(f => f.url().includes('iAgentLanding'));
    if (!found) throw new Error('iAgentLanding iframe not found');
    this.frame = found;
    return this.frame;
  }

  // ── Handle the Save dialog that sometimes appears after login ─────────────
  async handleSaveDialogIfPresent(): Promise<void> {
    const frame = await this.getFrame();
    try {
      const saveBtn = frame.locator('button:has-text("Save"), input[value="Save"]');
      await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
      await saveBtn.click();
      await this.page.waitForTimeout(2000);
    } catch {
      // No dialog – continue
    }
  }

  // ── Wait for the traveler tab content to load ─────────────────────────────
  async waitForPageLoad(): Promise<void> {
    const frame = await this.getFrame();
    await frame.locator('#searchCustomerInTab1').waitFor({ state: 'visible', timeout: 20000 });
  }

  // ── Search for a traveler by name or email ────────────────────────────────
  async searchTraveler(query: string): Promise<void> {
    const frame = await this.getFrame();
    const input = frame.locator('#searchCustomerInTab1');
    await input.waitFor({ state: 'visible', timeout: 15000 });
    await input.fill(query);
    await frame.locator('#customerSearchButtonIdInTab1').click({ force: true });
    await frame.locator('#customerSearchResultDivInTab1').waitFor({ state: 'attached', timeout: 20000 });
    await this.page.waitForTimeout(1500);
  }

  // ── Search for a customer by name (alias kept for backward compat) ────────
  async searchCustomer(name: string): Promise<void> {
    return this.searchTraveler(name);
  }

  // ── Select a traveler row by zero-based index ─────────────────────────────
  async selectTravelerByIndex(index: number): Promise<void> {
    const frame = await this.getFrame();
    const rows = frame.locator('.controlPanelUserTable_DataRow');
    const row = rows.nth(index);
    const radio = row.locator('input[type="radio"][name="customerId"]');
    await radio.waitFor({ state: 'attached' });
    await radio.evaluate((el: HTMLInputElement) => {
      el.checked = true;
      el.dispatchEvent(new Event('change', { bubbles: true }));
      el.click();
    });
    await this.page.waitForTimeout(1000);
  }

  // ── Select a traveller row whose email matches ────────────────────────────
  async selectTravellerByEmail(email: string): Promise<void> {
    const frame = await this.getFrame();
    await this.page.waitForTimeout(1500);
    await frame.evaluate(() => window.scrollTo(0, 0));
    const rows = frame.locator('.controlPanelUserTable_DataRow');
    const count = await rows.count();

    for (let i = 0; i < count; i++) {
      const row = rows.nth(i);
      const emailEl = row.locator('.controlPanelUserEmailValue');
      const rowEmail = ((await emailEl.textContent()) ?? '').trim();

      if (rowEmail.toLowerCase() === email.toLowerCase()) {
        const radio = row.locator('input[type="radio"][name="customerId"]');
        await radio.waitFor({ state: 'attached' });
        await radio.evaluate((el: HTMLInputElement) => {
          el.checked = true;
          el.dispatchEvent(new Event('change', { bubbles: true }));
          el.click();
        });
        await this.page.waitForTimeout(1000);
        return;
      }
    }
    throw new Error(`No traveller found with email: ${email}`);
  }

  // ── Click a locator and wait for network idle ─────────────────────────────
  async clickAndWait(locator: Locator, timeout = 10000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
    await locator.click({ force: true });
    await this.page.waitForTimeout(1500);
  }

  // ── Fill a locator field ──────────────────────────────────────────────────
  async fillField(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.clear();
    await locator.fill(value);
  }

  // ── Save traveler (click Save button inside iframe) ───────────────────────
  async saveTraveler(): Promise<void> {
    const frame = await this.getFrame();
    const saveBtn = frame.locator(
      '#saveTravelerButton, button:has-text("Save"), input[value="Save"]'
    ).first();
    await saveBtn.waitFor({ state: 'visible', timeout: 10000 });
    await saveBtn.click({ force: true });
    await this.page.waitForTimeout(2000);
  }

  // ── Fill the new traveler form ────────────────────────────────────────────
  async fillTravelerForm(name: string, email: string, phone: string, passport: string): Promise<void> {
    const frame = await this.getFrame();
    await frame.locator('input[name="firstName"], #travelerFirstName').first().fill(name.split(' ')[0]);
    const lastName = name.split(' ').slice(1).join(' ');
    if (lastName) {
      await frame.locator('input[name="lastName"], #travelerLastName').first().fill(lastName);
    }
    await frame.locator('input[name="email"], input[type="email"], #travelerEmail').first().fill(email);
    await frame.locator('input[name="mobilePhone"], input[name="phone"], #travelerPhone, input[id*="phone" i]').first().fill(phone);
    if (passport) {
      await frame.locator('input[name="passportNumber"], input[name="passport"], #travelerPassport').first().fill(passport);
    }
  }

  // ── Get the count of search result rows ───────────────────────────────────
  async getResultCount(): Promise<number> {
    const frame = await this.getFrame();
    const rows = frame.locator('.controlPanelUserTable_DataRow');
    return rows.count();
  }

  // ── Check if the traveler details panel is visible ────────────────────────
  // After clickProceed() the app renders the Traveler Info tab on the main
  // page (URL stays /welcome); check for that tab becoming visible.
  async isTravelerDetailsVisible(): Promise<boolean> {
    try {
      await this.page.locator(':text("Traveler Info")').first()
        .waitFor({ state: 'visible', timeout: 15000 });
      return true;
    } catch {
      return false;
    }
  }

  // ── Verify that the Traveller tab is active ───────────────────────────────
  async isTravellerTabSelected(): Promise<boolean> {
    const frame = await this.getFrame();
    const tab = frame.locator('#TravelerId');
    const cls = (await tab.getAttribute('class')) ?? '';
    return cls.includes('active');
  }

  // ── Check if "no results" message is visible ──────────────────────────────
  async isNoResultsVisible(): Promise<boolean> {
    const frame = await this.getFrame();
    try {
      const msg = frame.locator(
        '.no-results, #noResultsMessage, :text("No results"), :text("No travelers found"), :text("No records found")'
      ).first();
      return await msg.isVisible();
    } catch {
      return false;
    }
  }

  // ── Navigate back to iAgent landing and re-enter Traveler tab ────────────
  async navigateBackToTravelerTab(): Promise<void> {
    await this.page.goto(this.preProceedUrl, { waitUntil: 'domcontentloaded' });
    await this.page.waitForSelector('iframe#test', { timeout: 30000 });
    await this.page.waitForTimeout(2000);
    const frame = await this.getFrame();
    await this.closeMissedCallPanel();
    await this.handleSaveDialogIfPresent();
    const isActive = await this.isTravellerTabSelected();
    if (!isActive) {
      await frame.locator('#TravelerId').click();
    }
    await this.waitForPageLoad();
  }

  // ── Click the Proceed button ──────────────────────────────────────────────
  async clickProceed(): Promise<void> {
    this.preProceedUrl = this.page.url();
    const frame = await this.getFrame();
    const proceedBtn = frame.locator('#proceedToExistingCustomerInTab1');
    await frame.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await proceedBtn.evaluate((el: HTMLElement) => el.scrollIntoView({ block: 'center' }));
    await proceedBtn.click({ force: true });
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
    await this.page.waitForTimeout(2000);
  }
}
