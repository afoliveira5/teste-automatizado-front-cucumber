import { createBdd } from 'playwright-bdd';

import { treinaQaAtualizarDadosData } from '../fixtures/treinaqa-atualizar-dados.data.js';
import { TreinaQaAtualizarDadosPage } from '../pages/treinaqa-atualizar-dados.page.js';
import { TreinaQaLoginPage } from '../pages/treinaqa-login.page.js';

const { Given, When, Then } = createBdd();

Given('que estou logado e na tela de atualizar dados', async ({ page }) => {
  const login = new TreinaQaLoginPage(page);
  const atualizar = new TreinaQaAtualizarDadosPage(page);
  const { email, senha } = treinaQaAtualizarDadosData.login;

  await login.abrir();
  await login.fazerLogin(email, senha);
  await login.validarHomeAposLogin();
  await atualizar.abrirPeloMenu();
  await atualizar.validarCpfDesabilitado();
  await atualizar.validarCamposPreenchidos();
});

When('eu altero os dados com valores validos e salvo', async ({ page }) => {
  const atualizar = new TreinaQaAtualizarDadosPage(page);
  const dados = treinaQaAtualizarDadosData.dadosNovos;

  await atualizar.preencherDados({
    nome: dados.nome,
    rua: dados.rua,
    numeroCasa: dados.numeroCasa,
    bairro: dados.bairro,
    cidade: dados.cidade,
    estado: dados.estado,
  });
  await atualizar.clicarSalvar();
  await atualizar.validarModalSucesso();
});

When('eu aplico o cenario de erro de atualizacao {string}', async ({ page }, id: string) => {
  const atualizar = new TreinaQaAtualizarDadosPage(page);
  const cenario = treinaQaAtualizarDadosData.cenariosErro.find((c) => c.id === id);
  if (!cenario) {
    throw new Error(`Cenario de erro de atualizacao nao encontrado: ${id}`);
  }

  // Garante base valida antes de aplicar o valor invalido no campo alvo
  await atualizar.preencherDados(treinaQaAtualizarDadosData.dadosNovos);
  const modo = 'modo' in cenario && cenario.modo === 'forcar' ? 'forcar' : 'normal';
  await atualizar.aplicarValorNoCampo(cenario.campo, cenario.valor, modo);
  await atualizar.validarMensagemErroCampo(cenario.campo, cenario.mensagem);
});

Then('eu devo ver o modal de sucesso e voltar para a home', async ({ page }) => {
  const atualizar = new TreinaQaAtualizarDadosPage(page);
  await atualizar.confirmarModalSucesso();
});

Then('o botao salvar deve estar desabilitado', async ({ page }) => {
  const atualizar = new TreinaQaAtualizarDadosPage(page);
  await atualizar.validarBotaoSalvarDesabilitado();
});
