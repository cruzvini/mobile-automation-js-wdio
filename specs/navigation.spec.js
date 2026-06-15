const { expect } = require('chai');
const TabBarPage = require('../pages/components/tabBar.page');
const LoginPage = require('../pages/login.page');
const FormPage = require('../pages/form.page');
const SwipePage = require('../pages/swipe.page');

describe('Fluxo de Navegação e Usabilidade', function () {
  it('Navegação fluida entre as principais abas do aplicativo', async function () {
    // 1. Navega para Login e valida visibilidade
    await TabBarPage.navegarParaLogin();
    const telaLogin = await LoginPage.botaoAbaLogin;
    await LoginPage.esperarVisivel(telaLogin);
    expect(await telaLogin.isDisplayed()).to.be.true;

    // 2. Navega para Formulários e valida
    await TabBarPage.navegarParaForms();
    const telaForms = await FormPage.campoInput;
    await FormPage.esperarVisivel(telaForms);
    expect(await telaForms.isDisplayed()).to.be.true;

    // 3. Navega para Swipe e valida
    await TabBarPage.navegarParaSwipe();
    await SwipePage.aguardarTelaCarregar();
    expect(await SwipePage.tituloSwipe.isDisplayed()).to.be.true;

    // 4. Retorna para Home
    await TabBarPage.navegarParaHome();
    const telaHome = await $('~Home-screen');
    await TabBarPage.esperarVisivel(telaHome);
    expect(await telaHome.isDisplayed()).to.be.true;
  });

  it('Navegação profunda com retorno ao histórico anterior', async function () {
    // Inicia na tela de Home
    await TabBarPage.navegarParaHome();
    
    // Navega profundamente para a tela de Formulários
    await TabBarPage.navegarParaForms();
    expect(await FormPage.campoInput.isDisplayed()).to.be.true;

    // Simula a navegação de retorno (botão voltar físico ou de sistema)
    await driver.back();
    await browser.pause(1000);

    // Valida se o foco do aplicativo retornou para a tela inicial (Home)
    const telaHome = await $('~Home-screen');
    expect(await telaHome.isDisplayed()).to.be.true;
  });
});
