import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import pageHtml from './pageHtml.js'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), pageHtml()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{js,jsx}'],
    setupFiles: './src/test/setup.js',
  },
})
