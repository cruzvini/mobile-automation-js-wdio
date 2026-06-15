const path = require('path');
const { config } = require('./wdio.base.conf');

/**
 * Configurações específicas para execução local em simuladores iOS.
 */
exports.config = {
  ...config,

  // Porta padrão Appium
  port: 4723,

  // Habilita o serviço do Appium para iniciar/parar o servidor automaticamente
  services: [],

  // Capabilities do dispositivo
  capabilities: [{
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:deviceName': 'iPhone 15',
    'appium:app': path.join(process.cwd(), './apps/ios.simulator.wdio.native.app.v2.2.0.zip'),
    'appium:newCommandTimeout': 240,
    // Manter o app entre execuções
    'appium:noReset': true,
    'appium:fullReset': false
  }]
};
