# teste-automatizado-front-cucumber

Clone do **teste-automatizado-front** com **Gherkin / Cucumber** (`playwright-bdd`).

Fluxo:

```text
.feature (Gherkin)
  → steps (Given/When/Then)
    → pages (seletores + ações)
```

App treinaQA: https://github.com/afoliveira5/testes-automatizados-local

---

## Pré-requisito

```bash
cd ../testes-automatizados-local
npm run treinaqa:start
```

Confirme: http://localhost:3000

---

## Instalação

```bash
cd teste-automatizado-front-cucumber
cp .env.example .env
npm install
npx playwright install chromium
```

```env
TREINAQA_BASE_URL=http://localhost:3000
```

---

## Como rodar (tudo junto)

| Modo | Comando |
|------|---------|
| Toda a suíte (sucesso + erro) | `npm run test:e2e` |
| Headed | `npm run test:e2e:headed` |
| Só sucesso | `npm run test:e2e:sucesso` |
| Só erro | `npm run test:e2e:erro` |
| Por fluxo | `npm run test:e2e:login` / `cadastro` / `esqueci-senha` / `atualizar-dados` |
| UI Mode | `npm run test:e2e:ui` |
| Relatório | `npm run test:e2e:report` |

O script sempre roda `bddgen` antes (gera specs a partir dos `.feature`).

---

## Estrutura

```text
playwright/
  features/          → cenários Gherkin (.feature)
  steps/             → Given/When/Then → chama a page
  pages/             → elementos + ações
  fixtures/          → massa de dados
```

Features:

- `login.feature` — sucesso + erro
- `cadastro.feature` — sucesso + e-mail duplicado + outline de validações
- `esqueci-senha.feature` — sucesso + erro
- `atualizar-dados.feature` — sucesso + mesmas validações do cadastro (sem CPF/senha)
- `deletar-usuario.feature` — sucesso (exclui usuário novo) + cancelar

Por fluxo também: `npm run test:e2e:excluir`
