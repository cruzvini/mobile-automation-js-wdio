# Changelog

Todos os updates notáveis deste projeto serão documentados neste arquivo.

O formato é baseado no [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/) e este projeto adere ao [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-06-11

### Added
- **Estrutura e Arquitetura de POM**: Implementação rigorosa do padrão *Page Object Model* (POM) nas páginas `base.page.js`, `tabBar.page.js`, `login.page.js`, `form.page.js` e `swipe.page.js`.
- **Suite de Testes com 14 Cenários**:
  - Testes críticos marcados com a tag `@smoke` diretamente no título das especificações.
  - Inclusão do cenário de login com e-mail inválido contendo uma **falha proposital** configurada para fins de demonstração visual de erros e de stack trace no relatório Allure.
  - Implementação de fluxos completos de login, cadastro de usuário dinâmico, navegação profunda, submissão de formulário, scrolls/swipes horizontais em listas, componentes nativos (switch, dropdown nativo, caixas de diálogos nativas) e validações estruturais de UI.
- **Massa de Dados Parametrizada (Data-Driven)**: Criação de `data/testData.json` alimentando loops de asserções em 3 cenários distintos (formatos de e-mail inválido, login mal-sucedido e inputs múltiplos de formulários).
- **Configurações Separadas por Ambiente**: Arquivos `wdio.base.conf.js`, `wdio.android.conf.js` para Android local, `wdio.ios.conf.js` para iOS local e `wdio.browserstack.conf.js` para execução na nuvem do BrowserStack.
- **BrowserStack Cloud Integration**: Configuração de Capabilities para teste simultâneo em 2 dispositivos reais (Google Pixel 8 no Android 14 e iPhone 15 no iOS 17).
- **Retry Automático contra Flakiness**: Configuração no runner base de 1 re-tentativa com delay de 2 segundos para isolar falhas intermitentes.
- **Relatório Allure & Evidências**:
  - Geração automatizada de relatórios estatísticos Allure.
  - Hook `afterTest` configurado para capturar screenshots de tela de forma nativa sempre que ocorrer falha e anexá-los automaticamente ao report.
  - Lógica automática para ler logs de exceções e classificar a causa mais provável da falha (`Element not found`, `Timeout`, `AssertionError` ou `Other`), publicando-a diretamente na descrição do teste correspondente no Allure.
- **CI/CD Integrado com GitLab CI/CD**: Pipeline configurada para rodar em commits na branch padrão ou merge requests, dividindo-se nas etapas de verificação estática (ESLint), execução em nuvem (BrowserStack) e publicação do relatório Allure no GitLab Pages do repositório.
- **Configuração de Linter**: Instalação e ativação das regras do ESLint com regras específicas para WebdriverIO (`eslint-plugin-wdio`) e Mocha (`eslint-plugin-mocha`).
- **Documentação de Projeto**: Criação deste arquivo de histórico e de um manual `README.md` completo e de onboarding rápido.
