import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { CustomWorld } from '../../support/world.js';


Given('je suis sur la page de connexion', async function (this: CustomWorld) {
  await this.page.goto('https://www.saucedemo.com/inventory.html');
});

When('je saisie mon email {string}', async function (this: CustomWorld, email: string) {
  const loginPage = new LoginPage(this.page);
  await loginPage.saisirUserName(email);
});

When('je saisie mon mot de passe {string}', async function (this: CustomWorld, password: string) {
  const loginPage = new LoginPage(this.page);
  await loginPage.saisirPassword(password);
});

When('je clique sur le bouton de connexion', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.clickLoginButton();
});

Then('je devrais être redirigé vers la page d\'accueil', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
  expect(await loginPage.getCurrentUrl()).toContain('/inventory.html');
});
