const { expect } = require('chai');
const TabBarPage = require('../pages/components/tabBar.page');
const LoginPage = require('../pages/login.page');
const testData = require('../data/testData.json');

describe('Fluxo de Autenticação - Login e Cadastro', function () {
  before(async function () {
    await TabBarPage.navegarParaLogin();
  });

  beforeEach(async function () {
    await LoginPage.alternarParaAbaLogin();
  });

  it('Cadastro de novo usuário com sucesso', async function () {
    await LoginPage.alternarParaAbaCadastro();

    // Gera dados dinâmicos baseados no timestamp para garantir que o cadastro seja único
    const emailDinamico = `vini.qa.${Date.now()}@example.com`;
    const senhaValida = 'Password123!';

    await LoginPage.realizarCadastro(emailDinamico, senhaValida, senhaValida);

    const textoAlerta = await LoginPage.obterTextoAlerta();
    expect(textoAlerta).to.include('Signed Up!');
    expect(textoAlerta).to.include('You successfully signed up!');

    await LoginPage.aceitarAlerta();
  });

  it('Cadastro com dados já existentes', async function () {
    await LoginPage.alternarParaAbaCadastro();
    
    const usuarioExistente = testData.usuariosValidos[0];
    await LoginPage.realizarCadastro(usuarioExistente.email, usuarioExistente.password, usuarioExistente.password);

    const alertaAberto = await LoginPage.alertaEstaAberto();
    expect(alertaAberto).to.be.true;
    await LoginPage.aceitarAlerta();
  });

  it('Login com credenciais válidas', async function () {
    const usuarioValido = testData.usuariosValidos[0];
    
    await LoginPage.realizarLogin(usuarioValido.email, usuarioValido.password);

    const textoAlerta = await LoginPage.obterTextoAlerta();
    expect(textoAlerta).to.include('Success');
    expect(textoAlerta).to.include('You are logged in!');
    
    await LoginPage.aceitarAlerta();
  });

  it('Login com campos em branco', async function () {
    await LoginPage.realizarLogin('', '');

    const erroEmailVisivel = await LoginPage.erroEmailEstaVisivel();
    const erroSenhaVisivel = await LoginPage.erroSenhaEstaVisivel();

    expect(erroEmailVisivel).to.be.true;
    expect(erroSenhaVisivel).to.be.true;
  });

  // --- DATA-DRIVEN TESTING ---
  testData.formatosEmail.forEach((cenario, index) => {
    it(`Validação de formato de e-mail inválido - Caso ${index + 1}: ${cenario.email}`, async function () {
      await LoginPage.realizarLogin(cenario.email, 'SenhaValida123');

      const erroVisivel = await LoginPage.erroEmailEstaVisivel();
      expect(erroVisivel).to.be.true;

      const textoErro = await LoginPage.obterTexto(LoginPage.erroEmail);
      expect(textoErro).to.equal(cenario.erroEsperado);
    });
  });
});
