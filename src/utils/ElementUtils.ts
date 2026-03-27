import { Page, Locator, expect } from '@playwright/test';

export class ElementUtils {
    private page: Page;
    private timeout: number;

    constructor(page: Page, timeout = 10000) {
        this.page = page;
        this.timeout = timeout;
    }


    async waitForVisible(locator: Locator, timeout?: number) {
        await locator.waitFor({
            state: 'visible',
            timeout: timeout ?? this.timeout
        });
        return locator;
    }

    async waitForHidden(locator: Locator, timeout?: number) {
        await locator.waitFor({
            state: 'hidden',
            timeout: timeout ?? this.timeout
        });
    }

    async waitForAttached(locator: Locator, timeout?: number) {
        await locator.waitFor({
            state: 'attached',
            timeout: timeout ?? this.timeout
        });
        return locator;
    }

    /* =========================
       Actions sûres
       ========================= */

    async clickWhenVisible(locator: Locator, timeout?: number) {
        await this.waitForVisible(locator, timeout);
        await locator.click();
    }

    async typeWhenVisible(
        locator: Locator,
        value: string,
        timeout?: number
    ) {
        await this.waitForVisible(locator, timeout);
        await locator.fill(value);
    }

    async getTextWhenVisible(locator: Locator, timeout?: number): Promise<string> {
        await this.waitForVisible(locator, timeout);
        return await locator.textContent() ?? '';
    }

    /* =========================
       Scroll
       ========================= */

    async scrollToElement(locator: Locator) {
        await locator.scrollIntoViewIfNeeded();
    }

    /* =========================
       Vérifications
       ========================= */

    async isVisible(locator: Locator, timeout?: number): Promise<boolean> {
        try {
            await this.waitForVisible(locator, timeout);
            return true;
        } catch {
            return false;
        }
    }

    async isDisplayed(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    async waitForText(
        locator: Locator,
        expectedText: string,
        timeout?: number
    ): Promise<boolean> {
        try {
            await expect(locator).toHaveText(expectedText, {
                timeout: timeout ?? this.timeout
            });
            return true;
        } catch {
            return false;
        }
    }
}
