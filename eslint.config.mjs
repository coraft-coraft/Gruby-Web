import babelParser from '@babel/eslint-parser'
import fsd from './eslint-plugin-fsd/index.mjs'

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
    rules: {
      'fsd/no-upper-layer-import': 'error',
      'fsd/no-cross-slice-import': 'error',
      'fsd/no-cross-entity-import': 'error',
      'fsd/no-cross-widget-import': 'error',
    },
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
    rules: {
      'fsd/no-upper-layer-import': 'error',
      'fsd/no-cross-slice-import': 'error',
      'fsd/no-cross-entity-import': 'error',
      'fsd/no-cross-widget-import': 'error',
    },
  },
]
