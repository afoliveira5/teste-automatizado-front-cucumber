# teste-automatizado-front-cucumber

Automação **Playwright FRONT** do **treinaQA** com **Gherkin / Cucumber** (`playwright-bdd`).

Repositório: https://github.com/afoliveira5/teste-automatizado-front-cucumber

App treinaQA (host): https://github.com/afoliveira5/testes-automatizados-local

---

## Arquitetura

```text
.feature (Gherkin / cenários)
    → steps (Given / When / Then)
        → pages (seletores + ações)
```

| Camada | Pasta | Responsabilidade |
|--------|--------|------------------|
| Cenários | `playwright/features/` | Gherkin (sucesso e erro) |
| Steps | `playwright/steps/` | Orquestra o fluxo |
| Pages | `playwright/pages/` | Interage com a tela |
| Massa | `playwright/fixtures/` | Dados de teste |

---

## Pré-requisitos

| Item | Versão |
|------|--------|
| Node.js | 22 |
| treinaQA rodando | `http://localhost:3000` |

Em **outro terminal**, suba o app:

```bash
cd ../testes-automatizados-local
npm install
npm run treinaqa:start
```

Confirme: [http://localhost:3000](http://localhost:3000)  
Health: [http://localhost:3000/api/health](http://localhost:3000/api/health)

Usuário demo: `teste@gmail.com` / `Test@mobi2024`

---

## Instalação

```bash
cd teste-automatizado-front-cucumber
cp .env.example .env
npm install
npx playwright install chromium
```

Arquivo `.env`:

```env
TREINAQA_BASE_URL=http://localhost:3000
```

> Não commite o `.env` (já está no `.gitignore`).

---

## Como rodar

Todos os scripts rodam `bddgen` antes (gera os testes a partir dos `.feature`).

### Toda a suíte

| Modo | Comando |
|------|---------|
| **Headless** (padrão) | `npm run test:e2e` |
| **Headed** (navegador visível) | `npm run test:e2e:headed` |
| **Debug** (passo a passo) | `npm run test:e2e:debug` |
| **UI Mode** | `npm run test:e2e:ui` |

### Por tipo

| Foco | Comando |
|------|---------|
| Só cenários de **sucesso** | `npm run test:e2e:sucesso` |
| Só cenários de **erro** | `npm run test:e2e:erro` |

### Por fluxo

| Fluxo | Comando |
|-------|---------|
| Login | `npm run test:e2e:login` |
| Cadastro | `npm run test:e2e:cadastro` |
| Esqueci a senha | `npm run test:e2e:esqueci-senha` |
| Atualizar dados | `npm run test:e2e:atualizar-dados` |
| Excluir usuário | `npm run test:e2e:excluir` |

### Relatório

```bash
npm run test:e2e:report
```

---

## Features (cenários)

| Arquivo | Sucesso | Erro |
|---------|---------|------|
| `login.feature` | Login válido | Credenciais inválidas |
| `cadastro.feature` | Cadastro válido | E-mail duplicado + validações de campo |
| `esqueci-senha.feature` | Recuperação com e-mail válido | E-mail vazio |
| `atualizar-dados.feature` | Salvar dados válidos | Mesmas regras do cadastro (sem CPF/senha) |
| `deletar-usuario.feature` | Excluir usuário novo | Cancelar exclusão |

---

## Estrutura de pastas

```text
teste-automatizado-front-cucumber/
├── playwright/
│   ├── features/     # .feature (Gherkin)
│   ├── steps/        # Given/When/Then → page
│   ├── pages/        # Page Objects
│   └── fixtures/     # Massa de dados
├── .env.example
├── playwright.config.ts
├── package.json
└── README.md
```

---

## Fluxo rápido (copiar e colar)

```bash
# Terminal 1 — app
cd testes-automatizados-local
npm run treinaqa:start

# Terminal 2 — testes
cd teste-automatizado-front-cucumber
npm install
npx playwright install chromium
npm run test:e2e:headed
```
