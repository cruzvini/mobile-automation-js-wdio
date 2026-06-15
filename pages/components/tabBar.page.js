const BasePage = require('../base.page');

/**
 * Componente do TabBar inferior (barra de abas).
 * Compartilhado por todas as telas do aplicativo para fins de navegação.
 */
class TabBarPage extends BasePage {
  get abaHome() { return $('~Home'); }
  get abaWebView() { return $('~WebView'); }
  get abaLogin() { return $('~Login'); }
  get abaForms() { return $('~Forms'); }
  get abaSwipe() { return $('~Swipe'); }
  get abaDrag() { return $('~Drag'); }

  async navegarParaHome() {
    await this.clicar(this.abaHome);
  }

  async navegarParaWebView() {
    await this.clicar(this.abaWebView);
  }

  async navegarParaLogin() {
    await this.clicar(this.abaLogin);
  }

  async navegarParaForms() {
    await this.clicar(this.abaForms);
  }

  async navegarParaSwipe() {
    await this.clicar(this.abaSwipe);
  }

  async navegarParaDrag() {
    await this.clicar(this.abaDrag);
  }
}

module.exports = new TabBarPage();
