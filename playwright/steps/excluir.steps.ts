import { createBdd } from 'playwright-bdd';

import { treinaQaAtualizarDadosData } from '../fixtures/treinaqa-atualizar-dados.data.js';
import { treinaQaCadastroData } from '../fixtures/treinaqa-cadastro.data.js';
import { TreinaQaCadastroPage } from '../pages/treinaqa-cadastro.page.js';
import { TreinaQaExcluirPage } from '../pages/treinaqa-excluir.page.js';
import { TreinaQaLoginPage } from '../pages/treinaqa-login.page.js';

const { Given, When, Then } = createBdd();

Given('que cadastrei um usuario novo e estou na home', async ({ page }) => {
  const cadastro = new TreinaQaCadastroPage(page);
  const dados = treinaQaCadastroData.dadosValidos();

  await cadastro.abrirPeloLogin();
  await cadastro.preencherFormularioCompleto(dados);
  await cadastro.validarBotaoCadastrarHabilitado();
  await cadastro.clicarCadastrar();
  await cadastro.validarModalSucesso();
  await cadastro.confirmarModalSucessoEIrParaHome();
});

Given('que estou logado na home', async ({ page }) => {
  const login = new TreinaQaLoginPage(page);
  const { email, senha } = treinaQaAtualizarDadosData.login;

  await login.abrir();
  await login.fazerLogin(email, senha);
  await login.validarHomeAposLogin();
});

When('eu confirmo a exclusao do cadastro', async ({ page }) => {
  const excluir = new TreinaQaExcluirPage(page);
  await excluir.clicarExcluirParticipante();
  await excluir.validarModalConfirmacao();
  await excluir.confirmarExclusao();
});

When('eu abro a exclusao e cancelo', async ({ page }) => {
  const excluir = new TreinaQaExcluirPage(page);
  await excluir.clicarExcluirParticipante();
  await excluir.validarModalConfirmacao();
  await excluir.cancelarExclusao();
});

Then('eu devo ver o modal de exclusao com sucesso e ir para o login', async ({ page }) => {
  const excluir = new TreinaQaExcluirPage(page);
  await excluir.validarModalSucessoExclusao();
  await excluir.confirmarModalSucessoEIrParaLogin();
});

Then('eu continuo na home sem excluir', async ({ page }) => {
  const excluir = new TreinaQaExcluirPage(page);
  await excluir.validarContinuaNaHome();
});
