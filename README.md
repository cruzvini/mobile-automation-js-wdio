# Automação de Testes Mobile - JavaScript, WebdriverIO e Appium

[![Node Version](https://img.shields.io/badge/node-%3E%3D20.0.0-blue.svg)](https://nodejs.org)
[![WebdriverIO](https://img.shields.io/badge/WebdriverIO-v8.x-orange.svg)](https://webdriver.io)
[![Appium](https://img.shields.io/badge/Appium-v2.x-red.svg)](https://appium.io)
[![GitLab CI/CD](https://img.shields.io/badge/CI%2FCD-GitLab_CI--CD-orange.svg)](https://gitlab.com)

Este projeto consiste em uma suíte completa de automação de testes mobile para o aplicativo nativo de demonstração **WebdriverIO native-demo-app** (Android e iOS). Desenvolvido sob a arquitetura Page Object Model (POM), demonstra boas práticas de automação, flexibilidade multiplataforma, retries automáticos, testes guiados por dados (*data-driven*) e relatórios dinâmicos integrados com o Allure Report.

---

## 1. Configuração e Onboarding (Informações Gerais)

### Pré-requisitos
Para configurar e executar este projeto localmente, certifique-se de possuir:
*   **Node.js**: Versão `>= 20.0.0` (recomendado v25.9.0)
*   **Java Development Kit (JDK)**: Versão `8` ou superior (necessário para o Allure Report e ferramentas do Android)

#### Execuções Locais (Android Studio / Xcode)
*   **Android Studio**: Necessário apenas para execuções no Android local. O emulador de celular (AVD) **deve estar aberto e rodando** antes de iniciar os comandos de teste.
*   **Xcode** (Apenas macOS): Necessário apenas para execuções no iOS local. O simulador **deve estar aberto e rodando** antes do comando de teste.
*   **Comportamento do App**: Você **NÃO precisa instalar o aplicativo nem deixá-lo aberto**. O Appium irá instalar o arquivo `.apk` ou `.zip` da pasta `apps/` automaticamente no emulador aberto, abrir o app no início dos testes e fechá-lo ao término.

#### Execuções na Nuvem (BrowserStack)
*   **Sem necessidade de emuladores abertos**: Você **NÃO** precisa ter o Android Studio, Xcode ou qualquer emulador rodando localmente. O BrowserStack aloca e inicia automaticamente celulares reais na nuvem deles.
*   **Upload Automático**: O framework está configurado para fazer o upload automático do seu aplicativo local para a nuvem do BrowserStack antes de rodar os testes.

### Passo a Passo de Instalação e Configuração

1.  **Clonar o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/projeto-automacao-mobile-js-wdio-appium.git
    cd projeto-automacao-mobile-js-wdio-appium
    ```

2.  **Instalar dependências do projeto:**
    ```bash
    npm install
    ```
    *Nota: A instalação e registro dos drivers do Appium (`uiautomator2` e `xcuitest`) serão executados de forma 100% automática ao fim do comando através de um script de `postinstall` configurado no `package.json`.*

3.  **Configurar as Variáveis de Ambiente no `.env`:**
    Copie o arquivo de exemplo para criar o arquivo `.env` definitivo:
    ```bash
    cp .env.example .env
    ```
    Abra o `.env` gerado e configure os seguintes parâmetros:
    
    | Variável | Descrição / Funcionamento | Obrigatório |
    | :--- | :--- | :--- |
    | `BROWSERSTACK_USER` | Seu nome de usuário gerado no portal do BrowserStack. | Sim (apenas nuvem) |
    | `BROWSERSTACK_KEY` | Sua chave de acesso única gerada no portal do BrowserStack. | Sim (apenas nuvem) |
    | `BROWSERSTACK_ANDROID_APP` | O ID do aplicativo Android gerado após subir a APK na nuvem. | Não (possui fallback) |
    | `BROWSERSTACK_IOS_APP` | O ID do aplicativo iOS gerado após subir o pacote do app na nuvem. | Não (possui fallback) |
    | `EXECUTION_ENV` | Identifica a finalidade da execução local (ex: `local`). | Não |

4.  **Baixar e colocar os aplicativos na pasta local:**
    Crie uma pasta chamada `apps/` na raiz do projeto e adicione os binários baixados da [Página de Releases do Native Demo App (GitHub)](https://github.com/webdriverio/native-demo-app/releases):
    *   **Android**: Salvar a APK como `apps/android.wdio.native.app.v2.2.0.apk`
    *   **iOS**: Salvar o arquivo zipado como `apps/ios.simulator.wdio.native.app.v2.2.0.zip`

---

## 2. Guia de Execução e Relatórios (Operação)

### Casos de Teste Disponíveis
A suíte de testes contempla exatamente **10 cenários estruturados e integrados** marcados sob a tag `@smoke`:

| ID | Título do Cenário | Script (Spec) |
| :--- | :--- | :--- |
| **CT01** | Cadastro de novo usuário com sucesso | `login.spec.js` |
| **CT02** | Cadastro com dados já existentes | `login.spec.js` |
| **CT03** | Login com credenciais válidas | `login.spec.js` |
| **CT04** | Login com campos em branco | `login.spec.js` |
| **CT05** | Validação de formato de e-mail inválido (Data-driven) | `login.spec.js` |
| **CT06** | Preenchimento e submissão de formulário completo | `form.spec.js` |
| **CT07** | Validação de replicação de texto em tempo real no formulário | `form.spec.js` |
| **CT08** | Interação e validação de estados de componentes nativos | `form.spec.js` |
| **CT09** | Navegação fluida entre as principais abas do aplicativo | `navigation.spec.js` |
| **CT10** | Navegação profunda com retorno ao histórico anterior | `navigation.spec.js` |

### Comandos de Execução
Utilize os scripts abaixo para rodar as execuções do projeto:

| Comando | Descrição |
| :--- | :--- |
| `npm run test:android` | Executa a suíte completa no emulador ou dispositivo físico Android local |
| `npm run test:ios` | Executa a suíte completa no simulador ou dispositivo físico iOS local |
| `npm run test:browserstack` | Executa a suíte completa em paralelo na nuvem do BrowserStack (Android + iOS) |
| `npm run test:browserstack:android` | Executa a suíte completa apenas no dispositivo real Android na nuvem |
| `npm run test:browserstack:ios` | Executa a suíte completa apenas no dispositivo real iOS na nuvem |

### Geração de Evidências (Allure Report)
*   **Geração Automática**: O framework foi projetado com um hook de pós-execução (`onComplete`). Ao término dos testes, **o relatório HTML Allure é compilado automaticamente** na pasta `allure-report/`, sem a necessidade de comandos manuais adicionais.
*   **Visualização**: Para abrir o relatório compilado e visualizá-lo em seu navegador padrão, execute:
    ```bash
    npm run report:open
    ```
*   **Limpeza**: Para limpar relatórios e capturas de tela antigos antes de uma nova execução, utilize `npm run report:clean`.

### Integração Contínua (CI/CD)
O pipeline está configurado para o **GitLab CI/CD** via arquivo [`.gitlab-ci.yml`](file:///.gitlab-ci.yml). Ele executa três etapas em commits na branch padrão ou em merge requests:
1.  **Etapa de Linter (`lint`)**: Executa a validação estática de conformidade e estilo do código. **Esta é a primeira etapa: qualquer erro ou aviso de linter abortará a pipeline imediatamente, impedindo a execução dos testes subsequentes.**
2.  **Etapa de Testes (`test`)**: Executa a regressão de ponta a ponta (`npm run test:browserstack`) nos aparelhos reais na nuvem do BrowserStack. Se algum teste falhar, o build quebra, impedindo o deploy.
3.  **Etapa de Deploy (`deploy`)**: Compila os resultados e publica automaticamente o relatório final gerado no **GitLab Pages** através do job `pages`.

---

## 3. Arquitetura, Estrutura e Qualidade (Engenharia de QA)

### Arquitetura Page Object Model (POM)
O projeto adota o padrão POM de forma rigorosa. Todas as interações com a tela e mapeamento de seletores residem na pasta `pages/`, deixando os testes (`specs/`) focados exclusivamente no fluxo de negócios e asserções.
*   **BasePage**: Concentra comandos comuns, esperas implícitas e tratamentos multiplataforma para alertas nativos de sistema.
*   **Componentes de UI Comuns**: Componentes globais compartilhados por múltiplas telas (como a barra de abas de navegação inferior) são encapsulados em `pages/components/` (ex: `tabBar.page.js`).

### Qualidade e Estilo de Código (Linter)
A padronização das boas práticas de escrita e estruturação do projeto é mantida pelo **ESLint**. O linter audita o código buscando desvios estruturais e garantindo consistência técnica em toda a base do projeto.

```bash
# Executa a verificação estática do linter buscando inconformidades
npm run lint

# Corrige automaticamente a formatação do código (como aspas, pontos e vírgulas e espaçamentos)
npm run lint:fix
```

### Estrutura de Diretórios
A organização física dos arquivos do repositório é apresentada a seguir:

```
projeto-automacao-mobile/
├── .gitlab-ci.yml              # Configurações de pipeline e deploy no GitLab Pages
├── apps/                       # Diretório destinado para os binários locais (.apk e .zip) (ignorado no git)
├── config/                     # Arquivos de configurações do WebdriverIO por ambiente
├── data/                       # Massa de dados estruturada em JSON para testes parametrizados
├── docs/                       # Documentações do projeto (ignorado no git)
├── pages/                      # Page Objects das telas mapeadas no aplicativo
│   └── components/             # Componentes globais compartilhados (TabBar)
├── specs/                      # Arquivos contendo as suites de testes funcionais (specs)
└── package.json                # Gerenciamento de dependências e scripts de execução
```

---

## 4. Autor

**Vinicius Cruz**  
*QA Engineer*

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/cruzvinicius/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/cruzvini)

[viniciusauc@gmail.com](mailto:viniciusauc@gmail.com)
