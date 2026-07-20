/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// `base` targets GitHub Pages project sites, served from
// https://<user>.github.io/<repo>/. It only applies to production builds;
// local dev and tests run from `/`.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/saas-foundation/' : '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
  },
}))
