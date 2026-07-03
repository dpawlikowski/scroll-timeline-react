import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    // Only collect files that are explicitly test files – this prevents
    // vitest from treating setup helpers or the src/index barrel as test
    // candidates and also keeps the pattern symmetric with tsconfig.lib.json.
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
    coverage: {
      provider: 'v8',
      // Instrument only real source files …
      include: ['src/**/*.ts', 'src/**/*.tsx'],
      // … and exclude test infrastructure and the public barrel re-export.
      exclude: [
        'src/**/*.test.ts',
        'src/**/*.test.tsx',
        'src/test/**',
        'src/index.ts',
      ],
    },
  },
});
