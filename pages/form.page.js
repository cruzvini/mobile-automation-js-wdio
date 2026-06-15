const BasePage = require('./base.page');

/**
 * Page Object para a tela de Formulários (Forms).
 */
class FormPage extends BasePage {
  get campoInput() { return $('~text-input'); }
  get textoResultadoInput() { return $('~input-text-result'); }
  get switchComponente() { return $('~switch'); }
  get textoSwitch() { return $('~switch-text'); }
  get dropdownComponente() { return $('~Dropdown'); }
  get dropdownChevron() { return $('~dropdown-chevron'); }
  get botaoAtivo() { return $('~button-Active'); }
  get botaoInativo() { return $('~button-Inactive'); }

  async preencherInput(texto) {
    await this.preencher(this.campoInput, texto);
  }

  async obterResultadoInput() {
    return await this.obterTexto(this.textoResultadoInput);
  }

  async switchEstaAtivo() {
    const texto = await this.obterTexto(this.textoSwitch);
    return texto.includes('OFF');
  }

  // Altera estado do switch clicando nele
  async definirSwitch(statusDesejado) {
    const ativo = await this.switchEstaAtivo();
    if (ativo !== statusDesejado) {
      await this.clicar(this.switchComponente);
    }
  }

  /**
   * Abre o dropdown e seleciona uma opção com base na plataforma (Android vs iOS).
   * @param {string} opcao Texto exato da opção (ex: "webdriver.io is awesome")
   */
  async selecionarOpcaoDropdown(opcao) {
    if (this.isIOS) {
      // No iOS, precisamos clicar no Chevron para abrir o dropdown
      await this.clicar(this.dropdownChevron);
      // Localiza o componente Picker do iOS e define o valor
      const picker = await $('//XCUIElementTypePickerWheel');
      await picker.setValue(opcao);
      // Localiza e clica no botão "Done" para confirmar a seleção
      const botaoDone = await $('//*[@text="Done"] | //*[@label="Done"] | //*[@name="done_button"]');
      await this.clicar(botaoDone);
    } else {
      // No Android, clicamos diretamente no dropdown
      await this.clicar(this.dropdownComponente);
      // Localiza e clica na opção correspondente pelo texto do TextView do Android
      const elementoOpcao = await $(`//android.widget.CheckedTextView[@text="${opcao}"] | //*[@text="${opcao}"]`);
      await this.clicar(elementoOpcao);
    }
    // Aguarda a animação de fechamento do dropdown e atualização do texto na interface
    await browser.pause(1000);
  }

  // Retorna o texto atualmente selecionado no dropdown.
  async obterTextoDropdown() {
    if (this.isAndroid) {
      try {
        const selectors = ['//android.widget.TextView', '//android.widget.EditText'];
        for (const selector of selectors) {
          const elements = await $$(selector);
          for (const el of elements) {
            const text = await el.getText();
            if (
              text === 'webdriver.io is awesome' ||
              text === 'Appium is awesome' ||
              text === 'This app is awesome' ||
              text.includes('Select an item')
            ) {
              return text;
            }
          }
        }
      // eslint-disable-next-line no-empty
      } catch (err) {
      }
      return '';
    }
    return await this.obterTexto(this.dropdownComponente);
  }

  // Clica no botão ativo e aguarda o pop-up nativo.
  async submeterFormulario() {
    await this.clicar(this.botaoAtivo);
  }
}

module.exports = new FormPage();
