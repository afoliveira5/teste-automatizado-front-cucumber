import { createBdd } from 'playwright-bdd';

import { treinaQaCadastroData } from '../fixtures/treinaqa-cadastro.data.js';
import {
  TreinaQaCadastroPage,
  type CampoCadastro,
} from '../pages/treinaqa-cadastro.page.js';

const { Given, When, Then } = createBdd();

Given('que estou na tela de cadastro', async ({ page }) => {
  const cadastro = new TreinaQaCadastroPage(page);
  await cadastro.abrirPeloLogin();
});

When('eu preencho o cadastro com dados validos e confirmo', async ({ page }) => {
  const cadastro = new TreinaQaCadastroPage(page);
  const dados = treinaQaCadastroData.dadosValidos();
  await cadastro.preencherFormularioCompleto(dados);
  await cadastro.validarBotaoCadastrarHabilitado();
  await cadastro.clicarCadastrar();
});

When('eu tento cadastrar com e-mail ja existente', async ({ page }) => {
  const cadastro = new TreinaQaCadastroPage(page);
  const dados = treinaQaCadastroData.dadosValidos();
  dados.email = treinaQaCadastroData.emailJaCadastrado;
  await cadastro.preencherFormularioCompleto(dados);
  await cadastro.validarBotaoCadastrarHabilitado();
  await cadastro.clicarCadastrar();
});

When('eu aplico o cenario de erro de cadastro {string}', async ({ page }, id: string) => {
  const cadastro = new TreinaQaCadastroPage(page);
  const cenario = treinaQaCadastroData.cenariosErro.find((c) => c.id === id);
  if (!cenario) {
    throw new Error(`Cenario de erro nao encontrado: ${id}`);
  }

  const base = treinaQaCadastroData.dadosValidos();
  const modo = 'modo' in cenario && cenario.modo === 'forcar' ? 'forcar' : 'normal';

  await cadastro.preencherFormularioCompleto(base);
  await cadastro.aplicarValorNoCampo(cenario.campo as CampoCadastro, cenario.valor, modo);
  await cadastro.validarMensagemErroCampo(cenario.campo as CampoCadastro, cenario.mensagem);
});

Then('eu devo ver o modal de sucesso do cadastro', async ({ page }) => {
  const cadastro = new TreinaQaCadastroPage(page);
  await cadastro.validarModalSucesso();
});

Then('eu devo ver erro de e-mail ja cadastrado', async ({ page }) => {
  const cadastro = new TreinaQaCadastroPage(page);
  await cadastro.validarToast(/E-mail já cadastrado/i);
  await cadastro.validarMensagemErroCampo('emailCadastro', 'E-mail já cadastrado.');
});

Then('o botao cadastrar deve estar desabilitado', async ({ page }) => {
  const cadastro = new TreinaQaCadastroPage(page);
  await cadastro.validarBotaoCadastrarDesabilitado();
});
