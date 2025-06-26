module.exports = {
  root: true,
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  plugins: ['@typescript-eslint', 'react', 'spellcheck'],
  parser: '@typescript-eslint/parser',
  env: {
    browser: true,
    node: true,
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
  rules: {
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/explicit-module-boundary-types': 'error',
    '@typescript-eslint/no-unused-vars': [
      'error',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
    ],
    'spellcheck/spell-checker': [
      'error',
      {
        comments: true,
        strings: true,
        identifiers: true,
        lang: 'en_US',
        skipWords: [
          'uri',
          'otp',
          'signup',
          'Ico',
          'resize',
          'axios',
          'uuid',
          'props',
          'Lightish',
          'poppins',
          'redux',
          'growthvine',
          'ttf',
          'unselected-radio',
          'icomoon',
          'rgb',
          'onboarding',
          'bg1',
          'bg2',
          'bg3',
          'bg4',
          'poppins',
          'Swiper',
          'Biometrics',
          'Biometric',
          'Lightish'
        ],
        skipIfMatch: ['^[-\\w]+/[-\\w.]+$', '^http://[^s]*'],
        minLength: 3,
      },
    ],
  },
  overrides: [
    {
      files: ['**/__tests__/**', '**/*.test.*', '**/.*'],
      rules: {
        'spellcheck/spell-checker': 'off',
        'prettier/prettier': 'off',
      },
    },
    {
      files: ['metro.config.js', 'babel.config.js', 'jest.config.js', 'index.ts'],
      rules: {
        '@typescript-eslint/no-require-imports': 'off',
      },
    },
  ],
};
