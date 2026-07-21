import { createBdd } from 'playwright-bdd';

import { treinaQaLoginData } from '../fixtures/treinaqa-login.data.js';
import { TreinaQaLoginPage } from '../pages/treinaqa-login.page.js';

const { Given, When, Then } = createBdd();

Given('que estou na tela de login', async ({ page }) => {
  const login = new TreinaQaLoginPage(page);
  await login.abrir();
});

When('eu faco login com usuario valido', async ({ page }) => {
  const login = new TreinaQaLoginPage(page);
  const { email, senha } = treinaQaLoginData.usuarioValido;
  await login.fazerLogin(email, senha);
});

When('eu tento login com usuario invalido', async ({ page }) => {
  const login = new TreinaQaLoginPage(page);
  const { email, senha } = treinaQaLoginData.usuarioInvalido;
  await login.fazerLogin(email, senha);
});

Then('eu devo ver a home apos o login', async ({ page }) => {
  const login = new TreinaQaLoginPage(page);
  await login.validarHomeAposLogin();
});

Then('eu devo ver toast de erro no login', async ({ page }) => {
  const login = new TreinaQaLoginPage(page);
  await login.validarToastVisivel();
});
