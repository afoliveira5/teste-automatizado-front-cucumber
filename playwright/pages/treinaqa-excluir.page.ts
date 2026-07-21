import { expect, type Locator, type Page } from '@playwright/test';

/**
 * PAGE treinaQA — Excluir participante / cadastro
 */
export class TreinaQaExcluirPage {
  private readonly botaoExcluir: Locator;
  private readonly modalConfirmar: Locator;
  private readonly textoConfirmar: Locator;
  private readonly botaoNao: Locator;
  private readonly botaoSim: Locator;
  private readonly modalSucesso: Locator;
  private readonly textoSucesso: Locator;
  private readonly botaoOkSucesso: Locator;
  private readonly paginaHome: Locator;
  private readonly paginaLogin: Locator;

  public constructor(private readonly page: Page) {
    this.botaoExcluir = this.page.locator('#botaoExcluirParticipante');
    this.modalConfirmar = this.page.locator('#modalConfirmarExclusao');
    this.textoConfirmar = this.page.locator('#textoModalConfirmarExclusao');
    this.botaoNao = this.page.locator('#botaoNaoExcluir');
    this.botaoSim = this.page.locator('#botaoSimExcluir');
    this.modalSucesso = this.page.locator('#modalExclusaoSucesso');
    this.textoSucesso = this.page.locator('#textoModalExclusaoSucesso');
    this.botaoOkSucesso = this.page.locator('#botaoOkExclusao');
    this.paginaHome = this.page.locator('#view-home');
    this.paginaLogin = this.page.locator('#view-login');
  }

  public async clicarExcluirParticipante(): Promise<void> {
    await expect(this.botaoExcluir.or(this.page.locator('[data-cy="botaoExcluirParticipante"]'))).toBeVisible({
      timeout: 20000,
    });
    await this.botaoExcluir.click();
  }

  public async validarModalConfirmacao(): Promise<void> {
    await expect(this.modalConfirmar.or(this.page.locator('[data-cy="modalConfirmarExclusao"]'))).toBeVisible({
      timeout: 10000,
    });
    await expect(this.textoConfirmar).toContainText(/Deseja excluir seu cadastro/i);
  }

  public async confirmarExclusao(): Promise<void> {
    await expect(this.botaoSim).toBeVisible();
    await this.botaoSim.click();
  }

  public async cancelarExclusao(): Promise<void> {
    await expect(this.botaoNao).toBeVisible();
    await this.botaoNao.click();
  }

  public async validarModalSucessoExclusao(): Promise<void> {
    await expect(this.modalSucesso.or(this.page.locator('[data-cy="modalExclusaoSucesso"]'))).toBeVisible({
      timeout: 15000,
    });
    await expect(this.textoSucesso).toContainText(/Usuário Excluido com Sucesso/i);
  }

  public async confirmarModalSucessoEIrParaLogin(): Promise<void> {
    await expect(this.botaoOkSucesso).toBeVisible();
    await this.botaoOkSucesso.click();
    await expect(this.paginaLogin.or(this.page.locator('[data-cy="paginaLogin"]'))).toBeVisible({
      timeout: 20000,
    });
  }

  public async validarContinuaNaHome(): Promise<void> {
    await expect(this.modalConfirmar).toBeHidden({ timeout: 10000 });
    await expect(this.paginaHome.or(this.page.locator('[data-cy="paginaDados"]'))).toBeVisible({
      timeout: 15000,
    });
  }
}
