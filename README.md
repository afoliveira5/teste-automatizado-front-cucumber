# teste-automatizado-front-cucumber

Automação **Playwright FRONT** do **treinaQA** com **Gherkin / Cucumber** (`playwright-bdd`).

Repositório: https://github.com/afoliveira5/teste-automatizado-front-cucumber

App treinaQA (host web): https://github.com/afoliveira5/testes-automatizados-local

App treinaQA **Android (APK)** + automação mobile:  
https://github.com/afoliveira5/robot_automacao_front_mobile (`pasta treinaqa-android/`)

---

## App Android treinaQA (APK)

Além do site web (`localhost:3000`), existe o **APK nativo** do treinaQA para treinar automação no celular (Appium / Robot).

O código do app está no repositório de automação mobile:

| Item | Valor |
|------|--------|
| Repositório | https://github.com/afoliveira5/robot_automacao_front_mobile |
| Pasta do app | `treinaqa-android/` |
| Package | `com.treinaqa.app` |
| Guia completo | [treinaqa-android/README.md](https://github.com/afoliveira5/robot_automacao_front_mobile/blob/main/treinaqa-android/README.md) |

### O que você precisa para ter o APK no celular

1. **Android Studio** — [download](https://developer.android.com/studio) (SDK + Java inclusos)
2. **Celular Android** com cabo USB e **Depuração USB** ligada  
   (`Configurações → Opções do desenvolvedor → Depuração USB`)
3. Clonar o repositório mobile:

```bash
git clone https://github.com/afoliveira5/robot_automacao_front_mobile.git
cd robot_automacao_front_mobile
```

4. Gerar o APK (escolha uma opção):

**Android Studio (mais simples)**  
- Abra a pasta `treinaqa-android` no Android Studio  
- Aguarde o Gradle Sync  
- Menu **Build → Build Bundle(s) / APK(s) → Build APK(s)**  
- Saída: `treinaqa-android/app/build/outputs/apk/debug/app-debug.apk`

**Linha de comando (Windows)**

```bat
cd treinaqa-android
set JAVA_HOME=C:\Program Files\Android\Android Studio\jbr
gradlew.bat assembleDebug
```

5. Conectar o celular e instalar:

```bat
adb devices
adb install -r treinaqa-android\app\build\outputs\apk\debug\app-debug.apk
```

6. Abrir o app **treinaQA** no aparelho.  
   Login seed: `teste@gmail.com` / `Test@mobi2024`

> Este repositório Cucumber testa o **front web**. O APK e a automação mobile ficam no repositório `robot_automacao_front_mobile`.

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
