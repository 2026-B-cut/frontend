// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const bcut = require('./scripts/eslint-rules');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/**', '.expo/**', 'web-build/**', 'coverage/**', 'android/**', 'ios/**'],
  },
  {
    files: ['{app,components,features,hooks}/**/*.{js,jsx,ts,tsx}'],
    plugins: { bcut },
    rules: {
      'bcut/design-tokens': 'error',
      'bcut/ui-boundaries': 'error',
    },
  },
]);
