module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
    mocha: true
  },
  extends: [
    'eslint:recommended',
    'plugin:wdio/recommended',
    'plugin:mocha/recommended'
  ],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module'
  },
  plugins: [
    'wdio',
    'mocha'
  ],
  rules: {
    'no-unused-vars': 'error',
    'no-console': 'warn',
    'prefer-const': 'error',
    semi: ['error', 'always'],
    quotes: ['error', 'single'],
    'mocha/no-exclusive-tests': 'error',
    'mocha/no-skipped-tests': 'warn',
    'wdio/no-pause': 'off',
    'mocha/no-setup-in-describe': 'off'
  }
};
