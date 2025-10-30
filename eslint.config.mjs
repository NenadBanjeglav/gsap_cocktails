// eslint.config.mjs
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier';
import pluginPrettier from 'eslint-plugin-prettier';

export default defineConfig([
  ...nextVitals,
  ...nextTs,

  {
    plugins: {
      prettier: pluginPrettier,
    },
    rules: {
      // Let Prettier handle formatting issues
      'prettier/prettier': 'error',
    },
  },

  prettier,

  // Optional: customize ignores
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);
