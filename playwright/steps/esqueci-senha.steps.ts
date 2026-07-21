import { createBdd } from 'playwright-bdd';

import { treinaQaEsqueciSenhaData } from '../fixtures/treinaqa-esqueci-senha.data.js';
import { TreinaQaEsqueciSenhaPage } from '../pages/treinaqa-esqueci-senha.page.js';
import { TreinaQaLoginPage } from '../pages/treinaqa-login.page.js';

const { Given, When, Then } = createBdd();

Given('que estou na tela de esqueci a senha', async ({ page }) => {
  const login = new TreinaQaLoginPage(page);
  await login.abrir();
  await login.clicarEsqueciSenha();

  const esqueci = new TreinaQaEsqueciSenhaPage(page);
  await esqueci.validarTelaVisivel();
});

When('eu solicito recuperacao com e-mail valido', async ({ page }) => {
  const esqueci = new TreinaQaEsqueciSenhaPage(page);
  await esqueci.solicitarRecuperacao(treinaQaEsqueciSenhaData.emailRecuperacao);
});

When('eu solicito recuperacao com e-mail vazio', async ({ page }) => {
  const esqueci = new TreinaQaEsqueciSenhaPage(page);
  await esqueci.solicitarRecuperacao('');
});

Then('eu devo ver toast de sucesso na recuperacao', async ({ page }) => {
  const esqueci = new TreinaQaEsqueciSenhaPage(page);
  await esqueci.validarToastSucesso();
});

Then('eu devo ver toast de erro na recuperacao', async ({ page }) => {
  const esqueci = new TreinaQaEsqueciSenhaPage(page);
  await esqueci.validarToastErro(/e-mail válido/i);
});
