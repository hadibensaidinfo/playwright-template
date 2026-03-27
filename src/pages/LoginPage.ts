import { Page } from "@playwright/test";
import { LoginLocalisateur } from "../pages/Localisateur/LoginLocalisateur.js";
import { ElementUtils } from "../utils/ElementUtils.js";


class LoginPage {
    elementUtils: ElementUtils;
    constructor(private page: Page) {
        this.elementUtils = new ElementUtils(this.page);
    }

    async saisirUserName(username: string) {
        await this.elementUtils.typeWhenVisible(this.page.locator(LoginLocalisateur.usernameInput), username);
    }
    async saisirPassword( password: string) {
        await this.elementUtils.typeWhenVisible(this.page.locator(LoginLocalisateur.passwordInput), password);
    }
    async clickLoginButton() {
        await this.elementUtils.clickWhenVisible(this.page.locator(LoginLocalisateur.loginButton));
    }
    async getCurrentUrl() {
        return this.page.url();
    }
}

export { LoginPage };