import { Page, Locator } from 'playwright';
import { BasePage } from '../BasePage';

export class ISearchPage extends BasePage {
  readonly tripTypeOneWay: Locator;
  readonly tripTypeRoundTrip: Locator;
  readonly tripTypeMultiCity: Locator;
  readonly originInput: Locator;
  readonly destinationInput: Locator;
  readonly departureDateInput: Locator;
  readonly returnDateInput: Locator;
  readonly adultsInput: Locator;
  readonly childrenInput: Locator;
  readonly infantsInput: Locator;
  readonly cabinClassDropdown: Locator;
  readonly searchButton: Locator;
  readonly searchResults: Locator;
  readonly flightCards: Locator;
  readonly sortByDropdown: Locator;
  readonly priceFilter: Locator;
  readonly airlinesFilter: Locator;
  readonly stopsFilter: Locator;
  readonly noFlightsMessage: Locator;
  readonly loadingSpinner: Locator;

  constructor(page: Page) {
    super(page);
    this.tripTypeOneWay      = page.locator('[data-testid="trip-oneway"], input[value="oneway"], label:has-text("One Way")');
    this.tripTypeRoundTrip   = page.locator('[data-testid="trip-roundtrip"], input[value="roundtrip"], label:has-text("Round Trip")');
    this.tripTypeMultiCity   = page.locator('[data-testid="trip-multicity"], input[value="multicity"], label:has-text("Multi City")');
    this.originInput         = page.locator('[data-testid="origin-input"], #origin, input[name="from"], input[placeholder*="From"]');
    this.destinationInput    = page.locator('[data-testid="destination-input"], #destination, input[name="to"], input[placeholder*="To"]');
    this.departureDateInput  = page.locator('[data-testid="departure-date"], #departureDate, input[name="departDate"]');
    this.returnDateInput     = page.locator('[data-testid="return-date"], #returnDate, input[name="returnDate"]');
    this.adultsInput         = page.locator('[data-testid="adults-count"], #adults, input[name="adults"]');
    this.childrenInput       = page.locator('[data-testid="children-count"], #children, input[name="children"]');
    this.infantsInput        = page.locator('[data-testid="infants-count"], #infants, input[name="infants"]');
    this.cabinClassDropdown  = page.locator('[data-testid="cabin-class"], #cabinClass, select[name="cabin"]');
    this.searchButton        = page.locator('[data-testid="search-btn"], button:has-text("Search Flights"), button#searchFlights');
    this.searchResults       = page.locator('[data-testid="search-results"], .search-results-container');
    this.flightCards         = page.locator('[data-testid="flight-card"], .flight-card, .flight-result-item');
    this.sortByDropdown      = page.locator('[data-testid="sort-by"], select#sortBy, select[name="sortBy"]');
    this.priceFilter         = page.locator('[data-testid="price-filter"], .price-filter-slider, input[name="maxPrice"]');
    this.airlinesFilter      = page.locator('[data-testid="airlines-filter"], .airlines-filter');
    this.stopsFilter         = page.locator('[data-testid="stops-filter"], .stops-filter');
    this.noFlightsMessage    = page.locator('[data-testid="no-flights"], .no-flights-message');
    this.loadingSpinner      = page.locator('[data-testid="loading-spinner"], .loading-spinner, .search-loading');
  }

  async selectTripType(type: 'oneway' | 'roundtrip' | 'multicity'): Promise<void> {
    const map = { oneway: this.tripTypeOneWay, roundtrip: this.tripTypeRoundTrip, multicity: this.tripTypeMultiCity };
    await map[type].click();
  }

  async enterOrigin(city: string): Promise<void> {
    await this.fillField(this.originInput, city);
    await this.page.waitForSelector('.autocomplete-option, .suggestion-item', { timeout: 5000 }).catch(() => {});
    await this.page.locator('.autocomplete-option, .suggestion-item').first().click().catch(() => {});
  }

  async enterDestination(city: string): Promise<void> {
    await this.fillField(this.destinationInput, city);
    await this.page.waitForSelector('.autocomplete-option, .suggestion-item', { timeout: 5000 }).catch(() => {});
    await this.page.locator('.autocomplete-option, .suggestion-item').first().click().catch(() => {});
  }

  async setDepartureDate(date: string): Promise<void> {
    await this.fillField(this.departureDateInput, date);
  }

  async setReturnDate(date: string): Promise<void> {
    await this.fillField(this.returnDateInput, date);
  }

  async selectCabinClass(cabin: string): Promise<void> {
    await this.selectDropdownByLabel(this.cabinClassDropdown, cabin);
  }

  async searchFlights(): Promise<void> {
    await this.clickAndWait(this.searchButton);
    await this.page.waitForSelector('[data-testid="flight-card"], .flight-card', { timeout: 30000 }).catch(() => {});
  }

  async getFlightResultCount(): Promise<number> {
    return this.flightCards.count();
  }

  async sortResults(option: string): Promise<void> {
    await this.selectDropdownByLabel(this.sortByDropdown, option);
    await this.waitForPageLoad();
  }

  async isNoFlightsVisible(): Promise<boolean> {
    return this.isVisible(this.noFlightsMessage);
  }
}
