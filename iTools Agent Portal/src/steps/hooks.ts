import { Before, After, BeforeAll, AfterAll, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, chromium } from 'playwright';
import { CustomWorld } from '../support/world';
import * as fs from 'fs';

setDefaultTimeout(60 * 1000);

let browser: Browser;

BeforeAll(async () => {
  browser = await chromium.launch({
    headless: false,
    args: ['--start-maximized']
  });
});

Before(async function (this: CustomWorld) {
  this.context = await browser.newContext({ viewport: null });
  this.page    = await this.context.newPage();

  // Auto-close any extra tabs (e.g. AWS Connect) that open after login
  this.context.on('page', async (extraPage) => {
    try {
      await extraPage.waitForLoadState('domcontentloaded');
      await extraPage.close();
    } catch {
      // tab may already be closed
    }
  });
});

After(async function (this: CustomWorld) {
  if (!fs.existsSync('reports/screenshots')) {
    fs.mkdirSync('reports/screenshots', { recursive: true });
  }
  await this.page?.screenshot({
    path: `reports/screenshots/screenshot-${Date.now()}.png`
  });
  await this.context?.close();
});

AfterAll(async () => {
  await browser?.close();
});
