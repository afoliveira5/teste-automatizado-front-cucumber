import { expect, type Locator, type Page } from '@playwright/test';

export type CampoAtualizar =
  | 'nomeEdit'
  | 'email'
  | 'telefone'
  | 'rua'
  | 'numeroCasa'
  | 'bairro'
  | 'cidade'
  | 'estado';

export type DadosAtualizarTreinaQa = {
  nome?: string;
  email?: string;
  celular?: string;
  rua?: string;
  numeroCasa?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
};

/**
 * PAGE treinaQA — Atualizar dados (estilo JR)
 * Mesmas validações do cadastro nos campos editáveis.
 */
export class TreinaQaAtualizarDadosPage {
  private readonly paginaAtualizar: Locator;
  private readonly form: Locator;
  private readonly campoNome: Locator;
  private readonly campoEmail: Locator;
  private readonly campoCelular: Locator;
  private readonly campoCpf: Locator;
  private readonly campoRua: Locator;
  private readonly campoNumeroCasa: Locator;
  private readonly campoBairro: Locator;
  private readonly campoCidade: Locator;
  private readonly campoEstado: Locator;
  private readonly botaoSalvar: Locator;
  private readonly botaoCancelar: Locator;
  private readonly botaoVoltar: Locator;
  private readonly menuAtualizar: Locator;
  private readonly botaoEditarHome: Locator;
  private readonly modalSucesso: Locator;
  private readonly botaoOkModal: Locator;
  private readonly paginaHome: Locator;

  private readonly erroNome: Locator;
  private readonly erroEmail: Locator;
  private readonly erroCelular: Locator;
  private readonly erroRua: Locator;
  private readonly erroNumeroCasa: Locator;
  private readonly erroBairro: Locator;
  private readonly erroCidade: Locator;
  private readonly erroEstado: Locator;

  private readonly paginaAtualizarCy: Locator;
  private readonly botaoSalvarCy: Locator;
  private readonly menuAtualizarCy: Locator;

  public constructor(private readonly page: Page) {
    this.paginaAtualizar = this.page.locator('#view-atualizar');
    this.form = this.page.locator('#formAtualizarDados');
    this.campoNome = this.page.locator('#nomeEdit');
    this.campoEmail = this.page.locator('#email');
    this.campoCelular = this.page.locator('#telefone');
    this.campoCpf = this.page.locator('#cpf');
    this.campoRua = this.page.locator('#rua');
    this.campoNumeroCasa = this.page.locator('#numeroCasa');
    this.campoBairro = this.page.locator('#bairro');
    this.campoCidade = this.page.locator('#cidade');
    this.campoEstado = this.page.locator('#estado');
    this.botaoSalvar = this.page.locator('#button');
    this.botaoCancelar = this.page.locator('#linkCancelar');
    this.botaoVoltar = this.page.locator('#voltarAtualizar');
    this.menuAtualizar = this.page.locator('#menuAtualizar');
    this.botaoEditarHome = this.page.locator('#botaoEditar');
    this.modalSucesso = this.page.locator('#modalAtualizarSucesso');
    this.botaoOkModal = this.page.locator('#botaoOkAtualizar');
    this.paginaHome = this.page.locator('#view-home');

    this.erroNome = this.page.locator('#erro-nomeEdit');
    this.erroEmail = this.page.locator('#erro-email');
    this.erroCelular = this.page.locator('#erro-telefone');
    this.erroRua = this.page.locator('#erro-rua');
    this.erroNumeroCasa = this.page.locator('#erro-numeroCasa');
    this.erroBairro = this.page.locator('#erro-bairro');
    this.erroCidade = this.page.locator('#erro-cidade');
    this.erroEstado = this.page.locator('#erro-estado');

    this.paginaAtualizarCy = this.page.locator('[data-cy="paginaAtualizarDados"]');
    this.botaoSalvarCy = this.page.locator('[data-cy="botaoSalvar"]');
    this.menuAtualizarCy = this.page.locator('[data-cy="menu_atualizar_dados"]');
  }

  private locatorCampo(campo: CampoAtualizar): Locator {
    const mapa: Record<CampoAtualizar, Locator> = {
      nomeEdit: this.campoNome,
      email: this.campoEmail,
      telefone: this.campoCelular,
      rua: this.campoRua,
      numeroCasa: this.campoNumeroCasa,
      bairro: this.campoBairro,
      cidade: this.campoCidade,
      estado: this.campoEstado,
    };
    return mapa[campo];
  }

  private locatorErro(campo: CampoAtualizar): Locator {
    const mapa: Record<CampoAtualizar, Locator> = {
      nomeEdit: this.erroNome,
      email: this.erroEmail,
      telefone: this.erroCelular,
      rua: this.erroRua,
      numeroCasa: this.erroNumeroCasa,
      bairro: this.erroBairro,
      cidade: this.erroCidade,
      estado: this.erroEstado,
    };
    return mapa[campo];
  }

  public async abrirPeloMenu(): Promise<void> {
    await expect(this.menuAtualizar.or(this.menuAtualizarCy)).toBeVisible({ timeout: 20000 });
    await this.menuAtualizar.click();
    await this.validarTelaVisivel();
  }

  public async abrirPeloBotaoEditar(): Promise<void> {
    await expect(this.botaoEditarHome).toBeVisible({ timeout: 20000 });
    await this.botaoEditarHome.click();
    await this.validarTelaVisivel();
  }

  public async validarTelaVisivel(): Promise<void> {
    await expect(this.paginaAtualizar.or(this.paginaAtualizarCy)).toBeVisible({ timeout: 20000 });
    await expect(this.form).toBeVisible();
  }

  public async validarCpfDesabilitado(): Promise<void> {
    await expect(this.campoCpf).toBeDisabled();
  }

  public async validarCamposPreenchidos(): Promise<void> {
    await expect(this.campoNome).not.toHaveValue('');
    await expect(this.campoEmail).not.toHaveValue('');
    await expect(this.campoCelular).not.toHaveValue('');
    await expect(this.campoCpf).not.toHaveValue('');
    await expect(this.campoRua).not.toHaveValue('');
    await expect(this.campoNumeroCasa).not.toHaveValue('');
    await expect(this.campoBairro).not.toHaveValue('');
    await expect(this.campoCidade).not.toHaveValue('');
    await expect(this.campoEstado).not.toHaveValue('');
  }

  public async preencherNome(nome: string): Promise<void> {
    await this.campoNome.fill(nome);
  }

  public async preencherEmail(email: string): Promise<void> {
    await this.campoEmail.fill(email);
  }

  public async preencherCelular(celular: string): Promise<void> {
    await this.campoCelular.fill('');
    const digitos = celular.replace(/\D/g, '');
    if (digitos) {
      await this.campoCelular.pressSequentially(digitos, { delay: 15 });
    }
  }

  public async preencherRua(rua: string): Promise<void> {
    await this.campoRua.fill(rua);
  }

  public async preencherNumeroCasa(numero: string): Promise<void> {
    await this.campoNumeroCasa.fill(numero);
  }

  public async preencherBairro(bairro: string): Promise<void> {
    await this.campoBairro.fill(bairro);
  }

  public async preencherCidade(cidade: string): Promise<void> {
    await this.campoCidade.fill(cidade);
  }

  public async selecionarEstado(uf: string): Promise<void> {
    await this.campoEstado.selectOption(uf);
  }

  public async preencherDados(dados: DadosAtualizarTreinaQa): Promise<void> {
    if (dados.nome !== undefined) await this.preencherNome(dados.nome);
    if (dados.email !== undefined) await this.preencherEmail(dados.email);
    if (dados.celular !== undefined) await this.preencherCelular(dados.celular);
    if (dados.rua !== undefined) await this.preencherRua(dados.rua);
    if (dados.numeroCasa !== undefined) await this.preencherNumeroCasa(dados.numeroCasa);
    if (dados.bairro !== undefined) await this.preencherBairro(dados.bairro);
    if (dados.cidade !== undefined) await this.preencherCidade(dados.cidade);
    if (dados.estado !== undefined) await this.selecionarEstado(dados.estado);
  }

  /** Restaura base válida (form já veio preenchido do login) e aplica erro no campo. */
  public async aplicarValorNoCampo(
    campo: CampoAtualizar,
    valor: string,
    modo: 'normal' | 'forcar' = 'normal',
  ): Promise<void> {
    const locator = this.locatorCampo(campo);

    if (campo === 'estado') {
      await locator.selectOption(valor);
      return;
    }

    if (modo === 'forcar') {
      await locator.evaluate((el, v) => {
        const input = el as HTMLInputElement | HTMLSelectElement;
        input.value = v;
        input.dispatchEvent(new Event('blur', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }, valor);
      return;
    }

    if (campo === 'telefone') {
      await this.preencherCelular(valor);
      await this.campoCelular.blur();
      return;
    }

    await locator.fill(valor);
    await locator.blur();
  }

  public async validarMensagemErroCampo(
    campo: CampoAtualizar,
    mensagem: string | RegExp,
  ): Promise<void> {
    const erro = this.locatorErro(campo);
    await expect(erro).toBeVisible({ timeout: 10000 });
    await expect(erro).toContainText(mensagem);
  }

  public async clicarSalvar(): Promise<void> {
    const botao = this.botaoSalvar.or(this.botaoSalvarCy);
    await expect(botao).toBeEnabled({ timeout: 20000 });
    await botao.click();
  }

  public async validarBotaoSalvarDesabilitado(): Promise<void> {
    await expect(this.botaoSalvar.or(this.botaoSalvarCy)).toBeDisabled({ timeout: 10000 });
  }

  public async validarModalSucesso(): Promise<void> {
    await expect(this.modalSucesso).toBeVisible({ timeout: 15000 });
    await expect(this.page.locator('[data-cy="textoModalAtualizar"]')).toContainText(
      /Dados atualizado com sucesso/i,
    );
  }

  public async confirmarModalSucesso(): Promise<void> {
    await expect(this.botaoOkModal).toBeVisible();
    await this.botaoOkModal.click();
    await expect(this.paginaHome.or(this.page.locator('[data-cy="paginaDados"]'))).toBeVisible({
      timeout: 20000,
    });
  }

  public async clicarCancelar(): Promise<void> {
    await this.botaoCancelar.click();
  }

  public async clicarVoltar(): Promise<void> {
    await this.botaoVoltar.click();
  }
}
