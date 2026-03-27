import { setWorldConstructor, World as CucumberWorld } from '@cucumber/cucumber';
import { chromium, Browser, Page, BrowserContext, firefox, webkit } from 'playwright';

export class CustomWorld extends CucumberWorld {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  loginPage: any;


  async createSession(browserType: string) {
    const paramsOptions = { headless: false, args: ['--start-maximized', '--window-size=1920,1080', '--disable-infobars', '--disable-notifications'] };
    if (browserType === 'chromium') {
      this.browser = await chromium.launch(paramsOptions);
    } else if (browserType === 'firefox') {
      this.browser = await firefox.launch(paramsOptions);
    } else if (browserType === 'edge') {
      // Edge is supported via Chromium in Playwright
      this.browser = await chromium.launch(paramsOptions);
    } else if (browserType === 'webkit') {
      this.browser = await webkit.launch(paramsOptions);
    } else {
      throw new Error(`Unsupported browser type: ${browserType}`);
    }

  }
  async init() {
    await this.createSession('chromium');
    this.context = await this.browser.newContext({
      // storageState: 'storageState.json'
    });
    this.page = await this.context.newPage();
  }
  async close() {
    await this.page.close();
    await this.context.close();
    await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);
