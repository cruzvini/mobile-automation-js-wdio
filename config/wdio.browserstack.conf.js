const { config } = require('./wdio.base.conf');

/**
 * Configurações específicas para execução via BrowserStack.
 */
exports.config = {
  ...config,

  user: process.env.BROWSERSTACK_USER,
  key: process.env.BROWSERSTACK_KEY,

  // Habilita o serviço do BrowserStack para gerenciar túneis e relatórios automaticamente
  services: [
    ['browserstack', {
      // Se já houver um app pré-carregado configurado no .env, não faz o upload local novamente
      ...((process.env.BROWSERSTACK_ANDROID_APP || process.env.BROWSERSTACK_IOS_APP) ? {} : {
        app: (function () {
          const platform = (process.env.PLATFORM || '').toLowerCase();
          if (platform === 'ios') {
            return './apps/ios.simulator.wdio.native.app.v2.2.0.zip';
          }
          return './apps/android.wdio.native.app.v2.2.0.apk';
        })()
      })
    }]
  ],

  // Capabilities do dispositivo
  capabilities: (function () {
    const androidCaps = {
      // Android
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': 'Google Pixel 8',
      'appium:platformVersion': '14.0',
      'appium:app': process.env.BROWSERSTACK_ANDROID_APP || 'bs://DemoAppAndroid',
      'bstack:options': {
        deviceName: 'Google Pixel 8',
        osVersion: '14.0',
        realMobile: 'true',
        projectName: 'Mobile Automation Project JS/WDIO/Appium',
        buildName: 'Android Regression Suite',
        sessionName: 'Android Functional Tests'
      }
    };

    const iosCaps = {
      // iOS
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': 'iPhone 15',
      'appium:platformVersion': '17.0',
      'appium:app': process.env.BROWSERSTACK_IOS_APP || 'bs://DemoAppIOS',
      'bstack:options': {
        deviceName: 'iPhone 15',
        osVersion: '17.0',
        realMobile: 'true',
        projectName: 'Mobile Automation Project JS/WDIO/Appium',
        buildName: 'iOS Regression Suite',
        sessionName: 'iOS Functional Tests'
      }
    };

    const platform = (process.env.PLATFORM || '').toLowerCase();
    if (platform === 'android') {
      return [androidCaps];
    }
    if (platform === 'ios') {
      return [iosCaps];
    }
    return [androidCaps, iosCaps]; // Por padrão executa ambos em paralelo
  })(),

  // Configurações globais do BrowserStack
  commonCapabilities: {
    'bstack:options': {
      debug: true,       // Captura evidências no BrowserStack
      networkLogs: true, // Captura logs de rede
      video: true        // Grava vídeo
    }
  }
};
