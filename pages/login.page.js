const BasePage = require('./base.page');

/**
 * Page Object para a tela de Login / Cadastro (Sign Up).
 */
class LoginPage extends BasePage {
  // Abas superiores da tela de login
  get botaoAbaLogin() { return $('~button-login-container'); }
  get botaoAbaCadastro() { return $('~button-sign-up-container'); }

  // Campos de texto do formulário
  get campoEmail() { return $('~input-email'); }
  get campoSenha() { return $('~input-password'); }
  get campoConfirmarSenha() { return $('~input-repeat-password'); }

  // Botões de submissão
  get botaoLogin() { return $('~button-LOGIN'); }
  get botaoCadastro() { return $('~button-SIGN UP'); }
  get botaoLogOut() {
    return $('//*[@content-desc="button-LOGOUT"] | //*[@name="button-LOGOUT"] | //*[@text="LOG OUT"] | //*[@label="LOG OUT"]');
  }

  // Seletores de erros de validação utilizando expressões XPath multiplataforma (Android @text / iOS @label)
  get erroEmail() {
    return $('//*[@text="Please enter a valid email address"] | //*[@label="Please enter a valid email address"]');
  }

  get erroSenha() {
    return $('//*[@text="Please enter at least 8 characters"] | //*[@label="Please enter at least 8 characters"]');
  }

  get erroConfirmarSenha() {
    return $('//*[@text="Please enter the same password"] | //*[@label="Please enter the same password"]');
  }

  // Métodos de Ação
  async alternarParaAbaLogin() {
    await this.clicar(this.botaoAbaLogin);
  }

  async alternarParaAbaCadastro() {
    await this.clicar(this.botaoAbaCadastro);
  }

  // Executa o fluxo de login com as credenciais informadas.
  async realizarLogin(email, senha) {
    await this.preencher(this.campoEmail, email);
    await this.preencher(this.campoSenha, senha);
    await this.clicar(this.botaoLogin);
  }

  // Executa o fluxo de cadastro de novo usuário com as credenciais informadas.
  async realizarCadastro(email, senha, confirmarSenha) {
    await this.preencher(this.campoEmail, email);
    await this.preencher(this.campoSenha, senha);
    await this.preencher(this.campoConfirmarSenha, confirmarSenha);
    await this.clicar(this.botaoCadastro);
  }

  // Executa o fluxo de logout.
  async realizarLogOut() {
    // Se o botão de logout estiver visível, clica nele para deslogar
    try {
      const botao = await this.botaoLogOut;
      const visivel = await botao.isDisplayed();
      if (visivel) {
        await this.clicar(botao);
        // Aceita o alerta de logout se estiver aberto
        if (await this.alertaEstaAberto()) {
          await this.aceitarAlerta();
        }
      }
    } catch (err) {
      // Ignora erro se o botão de logout não estiver presente (já deslogado pelo reset de aba)
    }
  }

  // Verifica se a mensagem de erro de e-mail inválido está visível.
  async erroEmailEstaVisivel() {
    try {
      const el = await this.esperarVisivel(this.erroEmail, 5000);
      return await el.isDisplayed();
    } catch {
      return false;
    }
  }

  // Verifica se a mensagem de erro de senha curta está visível.
  async erroSenhaEstaVisivel() {
    try {
      const el = await this.esperarVisivel(this.erroSenha, 5000);
      return await el.isDisplayed();
    } catch {
      return false;
    }
  }

  // Verifica se a mensagem de erro de confirmação de senha está visível.
  async erroConfirmarSenhaEstaVisivel() {
    try {
      const el = await this.esperarVisivel(this.erroConfirmarSenha, 5000);
      return await el.isDisplayed();
    } catch {
      return false;
    }
  }
}

module.exports = new LoginPage();
