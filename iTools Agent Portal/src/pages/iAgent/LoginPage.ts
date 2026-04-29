import { Page } from 'playwright';
import { BasePage } from '../BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    const baseUrl = process.env.BASE_URL ?? 'http://13.235.19.138:8080';
    await this.page.goto(`${baseUrl}/login`, { timeout: 60000 });
    await this.page.locator('#inputusername').waitFor({ state: 'visible' });
  }

  async enterUsername(username: string): Promise<void> {
    await this.page.locator('#inputusername').fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.page.locator('#inputPwd').fill(password);
  }

  async clickLoginButton(): Promise<void> {
    await this.page.locator('#LoginButton').click({ force: true });
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async getErrorMessage(): Promise<string> {
    const errLocator = this.page.locator('.LoginError');
    await errLocator.waitFor({ state: 'visible', timeout: 5000 });
    return (await errLocator.textContent()) ?? '';
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async isOnLoginPage(): Promise<boolean> {
    return this.page.url().includes('/login');
  }
}
