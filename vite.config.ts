import { defineConfig } from 'vite-plus'

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  fmt: {
    tabWidth: 2,
    singleQuote: true,
    printWidth: 100,
    semi: false,
    sortImports: true,
  },
  lint: {
    options: { typeCheck: true, typeAware: true },
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: {
      'no-console': ['error', { allow: ['error'] }],
      'typescript/no-non-null-assertion': 'off',
      'vite-plus/prefer-vite-plus-imports': 'error',
    },
    plugins: ['import', 'promise', 'node'],
  },
  run: {
    cache: true,
  },
})
