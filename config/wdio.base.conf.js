process.env.NODE_NO_WARNINGS = '1';
process.env.DEBUG = '';

const path = require('path');
const { execSync, spawn } = require('child_process');
const net = require('net');
const dotenv = require('dotenv');
const allure = require('@wdio/allure-reporter').default;

dotenv.config();

let appiumProcess;

function checkPort(port) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    const onError = () => {
      socket.destroy();
      resolve(false);
    };
    socket.setTimeout(1000);
    socket.once('error', onError);
    socket.once('timeout', onError);
    socket.connect(port, '127.0.0.1', () => {
      socket.end();
      resolve(true);
    });
  });
}

async function waitForPort(port, timeout = 90000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await checkPort(port)) {
      return true;
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  throw new Error(`Timeout waiting for Appium to start on port ${port}`);
}

/**
 * Configuração base do WebdriverIO (Android local, iOS local, BrowserStack).
 */
exports.config = {
  specs: [
    path.join(__dirname, '../specs/**/*.spec.js')
  ],
  exclude: [],
  maxInstances: 1, // Mantem apenas um teste por vez
  logLevel: 'info',
  bail: 0, // Cancela a execução se houver N falhas (0 = desativado)

  // Timeout padrão para esperas explícitas (ex: waitForDisplayed)
  waitforTimeout: 15000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  // Framework e runner
  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 90000 // Aumentado para lidar com a lentidão inerente do emulador mobile
  },

  // Teste com falha será reexecutado uma vez antes de ser marcado como falha.
  specFileRetries: 1,
  specFileRetriesDelay: 2,
  specFileRetriesDeferred: true,
  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false,
    }]
  ],

  /**
   * Hook executado após a conclusão de cada teste (passando ou falhando).
   */
  afterTest: async function (test, context, { passed }) {
    // Captura screenshot para todos os testes (evidência de sucesso ou falha)
    try {
      const screenshot = await browser.takeScreenshot();
      const tituloAnexo = passed ? 'Screenshot de Sucesso' : 'Screenshot da Falha';
      allure.addAttachment(
        tituloAnexo,
        Buffer.from(screenshot, 'base64'),
        'image/png'
      );
    } catch (err) {
      // ESLint desabilitado para não apontar o uso de console.warn
      // eslint-disable-next-line no-console
      console.warn('Falha ao capturar screenshot de evidência:', err.message);
    }
  },

  /**
   * Hook executado antes do início de todas as execuções de teste.
   * Inicia o servidor Appium local se não for execução na nuvem.
   */
  onPrepare: async function (config) {
    const isBrowserStack = config.services && config.services.some(service => {
      if (Array.isArray(service)) {
        return service[0] === 'browserstack';
      }
      return service === 'browserstack';
    });
    if (!isBrowserStack) {
      // eslint-disable-next-line no-console
      console.log('Iniciando o servidor Appium localmente...');
      const port = config.port || 4723;

      const inUse = await checkPort(port);
      if (inUse) {
        // eslint-disable-next-line no-console
        console.log(`Porta ${port} já está em uso. Assumindo que o Appium já está rodando.`);
        return;
      }

      appiumProcess = spawn('npx', ['appium', '--port', port.toString(), '--base-path', '/'], {
        shell: true,
        stdio: 'inherit'
      });

      await waitForPort(port, 90000);
      // eslint-disable-next-line no-console
      console.log(`Servidor Appium iniciado com sucesso na porta ${port}.`);
    }
  },

  /**
   * Hook executado após a finalização de todos os processos de teste.
   * Compila automaticamente os arquivos JSON gerando o relatório Allure final em HTML.
   */
  onComplete: function () {
    if (appiumProcess) {
      // eslint-disable-next-line no-console
      console.log('Finalizando o servidor Appium local...');
      appiumProcess.kill('SIGTERM');
      if (process.platform === 'win32') {
        try {
          execSync(`taskkill /pid ${appiumProcess.pid} /t /f`);
        } catch (e) {
          // eslint-disable-next-line no-empty
        }
      }
    }

    // eslint-disable-next-line no-console
    console.log('\n==================================================');
    // eslint-disable-next-line no-console
    console.log('Compilando relatório Allure automaticamente...');
    try {
      execSync('npm run report:generate', { stdio: 'inherit' });
      // eslint-disable-next-line no-console
      console.log('Allure Report gerado com sucesso na pasta "allure-report"!');
      // eslint-disable-next-line no-console
      console.log('Para visualizá-lo localmente, execute: npm run report:open');
      // eslint-disable-next-line no-console
      console.log('==================================================\n');
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Erro ao compilar o Allure Report automaticamente:', err.message);
    }
  }
};
