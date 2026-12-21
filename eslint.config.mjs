import babelParser from '@babel/eslint-parser'
import fsd from './eslint-plugin-fsd/index.mjs'

const fsdRules = {
  'fsd/no-upper-layer-import': 'error',
  'fsd/no-cross-slice-import': 'error',
  'fsd/no-cross-entity-import': 'error',
  'fsd/no-cross-widget-import': 'error',
  'fsd/no-cross-page-import': 'error',
  'fsd/valid-filename': 'error',
}

const generalRules = {
  'camelcase': ['error', { properties: 'never', ignoreDestructuring: false }],
  'new-cap': ['error', { newIsCap: true, capIsNew: false }],
  'no-console': 'warn',
  'no-debugger': 'error',
  'eqeqeq': ['error', 'always'],
  'no-restricted-syntax': [
    'error',
    { selector: 'LabeledStatement', message: 'Labels are not allowed.' },
    { selector: 'WithStatement', message: 'with is not allowed.' },
  ],
}

export default [
  { ignores: ['src/routeTree.gen.ts'] },
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          plugins: [['@babel/plugin-syntax-typescript', { allExtensions: true }]],
        },
      },
    },
    plugins: { fsd },
    rules: { ...fsdRules, ...generalRules },
  },
  {
    files: ['src/**/*.tsx'],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          plugins: [
            ['@babel/plugin-syntax-typescript', { allExtensions: true, isTSX: true }],
            '@babel/plugin-syntax-jsx',
          ],
        },
      },
    },
    plugins: { fsd },
    rules: { ...fsdRules, ...generalRules },
  },
]
