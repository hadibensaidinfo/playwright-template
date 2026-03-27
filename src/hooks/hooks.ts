import { Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';

setDefaultTimeout(60000);

Before(async function (this: CustomWorld) {
    console.log("--- HOOK BEFORE ---");

    await this.init();

    await this.page.setViewportSize({
        width: 1920,
        height: 1080
    });
});

After(async function (this: CustomWorld, scenario) {
    console.log("--- HOOK AFTER ---");

    if (scenario.result?.status === Status.FAILED && this.page) {
        const screenshot = await this.page.screenshot({ fullPage: true });
        this.attach(screenshot, 'image/png');
    }

    if (this.page) {
        await this.close();
    }
});