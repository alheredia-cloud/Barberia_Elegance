import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    // Las pruebas de src/tests/jasmine son de Jasmine y las ejecuta Karma (npm run test:karma)
    include: ['src/tests/*.test.{js,jsx}'],
  },
});
