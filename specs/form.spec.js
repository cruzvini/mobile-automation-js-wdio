const { expect } = require('chai');
const TabBarPage = require('../pages/components/tabBar.page');
const FormPage = require('../pages/form.page');
const testData = require('../data/testData.json');

describe('Fluxo de Interações com Formulários', function () {
  before(async function () {
    await TabBarPage.navegarParaForms();
  });

  beforeEach(async function () {
    await FormPage.campoInput.clearValue();
  });

  it('Preenchimento e submissão de formulário completo', async function () {
    const dadosForm = testData.formularios[0];

    await FormPage.preencherInput(dadosForm.texto);
    await FormPage.definirSwitch(dadosForm.ativarSwitch);
    await FormPage.selecionarOpcaoDropdown(dadosForm.opcaoDropdown);

    await FormPage.submeterFormulario();

    const textoAlerta = await FormPage.obterTextoAlerta();
    expect(textoAlerta).to.include(dadosForm.mensagemSucessoEsperada);

    await FormPage.aceitarAlerta();
  });

  it('Validação de replicação de texto em tempo real no formulário', async function () {
    const textoDigitado = 'Vinicius Cruz QA';
    await FormPage.preencherInput(textoDigitado);

    const resultado = await FormPage.obterResultadoInput();
    expect(resultado).to.equal(textoDigitado);
  });

  it('Interação e validação de estados de componentes nativos', async function () {
    // 1. Interação e validação de Switch (Toggle)
    await FormPage.definirSwitch(true);
    let textoSwitch = await FormPage.obterTexto(FormPage.textoSwitch);
    expect(textoSwitch).to.include('OFF');

    await FormPage.definirSwitch(false);
    textoSwitch = await FormPage.obterTexto(FormPage.textoSwitch);
    expect(textoSwitch).to.include('ON');

    // 2. Interação e validação de Dropdown
    const opcao = 'Appium is awesome';
    await FormPage.selecionarOpcaoDropdown(opcao);
    
    const textoSelecionado = await FormPage.obterTextoDropdown();
    expect(textoSelecionado).to.include(opcao);
  });
});
