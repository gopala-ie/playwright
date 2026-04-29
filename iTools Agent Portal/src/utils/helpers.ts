import { Page } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

export async function takeScreenshot(page: Page, name: string): Promise<void> {
  const dir = path.join(process.cwd(), 'screenshots');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  await page.screenshot({ path: path.join(dir, `${name}-${Date.now()}.png`), fullPage: true });
}

export function formatDate(date: Date): string {
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
}

export function getFutureDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return formatDate(d);
}

export async function waitForNetworkIdle(page: Page, timeout = 10000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

export async function retryClick(page: Page, selector: string, retries = 3): Promise<void> {
  for (let i = 0; i < retries; i++) {
    try {
      await page.click(selector, { timeout: 5000 });
      return;
    } catch {
      if (i === retries - 1) throw new Error(`Failed to click ${selector} after ${retries} attempts`);
      await page.waitForTimeout(1000);
    }
  }
}
