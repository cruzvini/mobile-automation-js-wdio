/**
 * Classe base para todos os Page Objects do projeto.
 * Contém wrappers comuns, esperas explícitas e utilitários multiplataforma.
 */
class BasePage {
  // Execução atual em Android.
  get isAndroid() {
    return driver.isAndroid;
  }

  // Execução atual em iOS.
  get isIOS() {
    return driver.isIOS;
  }

  /**
   * Aguarda um elemento estar visível na tela de forma explícita.
   * @param {WebdriverIO.Element|string} elemento Elemento ou seletor
   * @param {number} [timeout=10000] Tempo máximo de espera em milissegundos
   */
  async esperarVisivel(elemento, timeout = 10000) {
    const el = typeof elemento === 'string' ? await $(elemento) : elemento;
    await el.waitForDisplayed({ timeout });
    return el;
  }

  // Aguarda e clica em um elemento.
  async clicar(elemento) {
    const el = await this.esperarVisivel(elemento);
    await el.click();
  }

  // Aguarda, limpa e define o valor de um campo de entrada (input).
  async preencher(elemento, valor) {
    const el = await this.esperarVisivel(elemento);
    await el.setValue(valor);
  }

  // Aguarda e retorna o texto de um elemento.
  async obterTexto(elemento) {
    const el = typeof elemento === 'string' ? await $(elemento) : elemento;
    await this.esperarVisivel(el);
    let text = await el.getText();
    if (!text || (this.isAndroid && text.trim().length <= 1)) {
      try {
        const filhos = this.isAndroid
          ? await el.$$('.//android.widget.TextView')
          : await el.$$('.//XCUIElementTypeStaticText');
        for (const filho of filhos) {
          if (await filho.isDisplayed()) {
            const val = await filho.getText();
            if (val && val.trim().length > 1) {
              text = val;
              break;
            }
          }
        }
      } catch (err) {
        // Ignora e retorna vazio se não encontrar filho de texto
      }
    }
    return text;
  }

  // Verifica se o alerta nativo está aberto.
  async alertaEstaAberto() {
    try {
      await browser.getAlertText();
      return true;
    } catch (err) {
      if (err.message && err.message.includes('no such alert')) {
        return false;
      }
      if (this.isAndroid) {
        const hasButton = await $('//*[@resource-id="android:id/button1"]').isDisplayed().catch(() => false);
        return hasButton;
      } else {
        const hasAlert = await $('//XCUIElementTypeAlert').isDisplayed().catch(() => false);
        return hasAlert;
      }
    }
  }

  // Retorna o texto contido no alerta nativo.
  async obterTextoAlerta() {
    await browser.waitUntil(async () => await this.alertaEstaAberto(), {
      timeout: 15000,
      timeoutMsg: 'Alerta nativo não apareceu dentro do tempo estipulado.'
    });

    try {
      return await browser.getAlertText();
    } catch (err) {
      if (this.isAndroid) {
        let textViews = await $$('//android.widget.TextView[contains(@resource-id, "title") or contains(@resource-id, "message") or contains(@resource-id, "alertTitle")]');
        if (textViews.length === 0) {
          textViews = await $$('//*[@resource-id="android:id/parentPanel"]//android.widget.TextView');
        }
        let text = '';
        for (const el of textViews) {
          if (await el.isDisplayed().catch(() => false)) {
            const elText = await el.getText();
            if (elText && elText !== 'OK' && elText !== 'CANCEL' && elText !== 'ASK ME LATER') {
              text += elText + ' ';
            }
          }
        }
        return text.trim();
      } else {
        const textEls = await $$('//XCUIElementTypeAlert//XCUIElementTypeStaticText');
        let text = '';
        for (const el of textEls) {
          if (await el.isDisplayed().catch(() => false)) {
            text += await el.getText() + ' ';
          }
        }
        return text.trim();
      }
    }
  }

  // Aceita o alerta nativo clicando no botão "OK". 
  async aceitarAlerta() {
    await browser.waitUntil(async () => await this.alertaEstaAberto(), {
      timeout: 15000,
      timeoutMsg: 'Alerta não apareceu para ser aceito.'
    });

    try {
      await browser.acceptAlert();
    } catch (err) {
      if (this.isAndroid) {
        const okButton = await $('//*[@resource-id="android:id/button1"] | //*[@text="OK"]');
        await okButton.click();
      } else {
        const okButton = await $('//XCUIElementTypeAlert//XCUIElementTypeButton[@label="OK"] | //XCUIElementTypeAlert//XCUIElementTypeButton[1]');
        await okButton.click();
      }
    }
  }
}

module.exports = BasePage;
