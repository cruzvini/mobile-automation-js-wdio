const path = require('path');
const { config } = require('./wdio.base.conf');

/**
 * Configurações específicas para execução local em dispositivos/emuladores Android.
 */
exports.config = {
  ...config,

  // Porta padrão Appium
  port: 4723,

  // Habilita o serviço do Appium para iniciar/parar o servidor automaticamente
  services: [],

  // Capabilities do dispositivo
  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Emulator',
    'appium:app': path.join(process.cwd(), './apps/android.wdio.native.app.v2.2.0.apk'),
    'appium:appWaitActivity': 'com.wdiodemoapp.MainActivity',
    'appium:newCommandTimeout': 240,
    // Manter o app entre execuções
    'appium:noReset': false,
    'appium:fullReset': false
  }]
};
