import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

export default defineConfig(
  { ignores: ['dist/**', 'dist-electron/**', 'release/**', 'scratch/**'] },
  {
    files: ['**/*.ts', '**/*.tsx'],
    extends: [js.configs.recommended, ts.configs.recommended],
  },
  {
    files: ['**/*.mjs'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    // As funções enviadas via CDP também usam os objetos da janela do Electron.
    files: ['scripts/*.mjs'],
    languageOptions: { globals: globals.browser },
  },
);
