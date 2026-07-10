import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      // Mirror demo/vite.config.ts so demo tests import the library from
      // source (../src) exactly as the running demo does.
      'scroll-timeline-react': resolve(__dirname, 'src/index.ts'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    // Run each test file in a forked child process rather than a worker
    // thread. The jsdom environment tears down cleanly per-fork; under the
    // default thread pool, parallel teardown surfaces spurious unhandled
    // errors (and can OOM) even though every test itself passes.
    pool: 'forks',
    setupFiles: ['./src/test/setup.ts'],
    // Only collect files that are explicitly test files – this prevents
    // vitest from treating setup helpers or the src/index barrel as test
    // candidates and also keeps the pattern symmetric with tsconfig.lib.json.
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'demo/**/*.test.ts', 'demo/**/*.test.tsx'],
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
