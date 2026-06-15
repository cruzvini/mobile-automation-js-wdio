const BasePage = require('./base.page');

/**
 * Page Object para a tela de Swipe (Deslize).
 * Valida o carregamento da tela na suite de navegação.
 */
class SwipePage extends BasePage {
  get tituloSwipe() {
    return $('//*[@text="Swipe horizontal"] | //*[@label="Swipe horizontal"]');
  }

  async aguardarTelaCarregar() {
    await this.esperarVisivel(this.tituloSwipe, 10000);
  }
}

module.exports = new SwipePage();
