const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  {
    ignores: ['coverage']
  },
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'commonjs',
      globals: {
        ...globals.node
      }
    },
    ...js.configs.recommended,
    rules: {
      'no-console': 'off'
    }
  }
];

