// @ts-check
import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
// The eslint-community fork of eslint-plugin-jsx-a11y: same rules, supports ESLint 10.
import jsxA11y from 'eslint-plugin-jsx-a11y-x';
import angular from 'angular-eslint';

export default defineConfig([
  { ignores: ['**/dist/**', '**/.angular/**', 'pro-dist/**'] },
  {
    files: ['**/*.{ts,tsx}'],
    ignores: ['apps/clinic/**'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      reactHooks.configs.flat['recommended-latest'],
      jsxA11y.configs.recommended,
    ],
    rules: {
      // Destructuring a prop out to leave it off the DOM element is intended.
      '@typescript-eslint/no-unused-vars': ['error', { ignoreRestSiblings: true }],
      // DOM autofocus stays banned; React Aria's FocusScope autoFocus moves focus into a modal.
      'jsx-a11y-x/no-autofocus': ['error', { ignoreNonDOM: true }],
    },
  },
  // The clinic is Angular: its TypeScript and templates get angular-eslint, with the template
  // accessibility rules.
  {
    files: ['apps/clinic/**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'app', style: 'kebab-case' },
      ],
    },
  },
  {
    files: ['apps/clinic/**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
  },
]);
