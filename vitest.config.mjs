import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.test.{js,ts}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'tests/', '**/*.d.ts', '**/*.config.*'],
    },
    setupFiles: ['tests/setup.ts'],
    server: {
      deps: {
        external: ['~/pages/**'],
      },
    },
  },
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('.', import.meta.url)),
      '@': fileURLToPath(new URL('.', import.meta.url)),
      '#app': fileURLToPath(new URL('./.nuxt/imports/app.mjs', import.meta.url)),
      '#components': fileURLToPath(new URL('./.nuxt/imports/components.mjs', import.meta.url)),
      '#imports': fileURLToPath(new URL('./.nuxt/imports/imports.mjs', import.meta.url)),
    },
  },
})