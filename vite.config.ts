import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import styleX from '@stylexjs/unplugin/vite'
import { defineConfig } from 'vitest/config'

const SRC = new URL('./src', import.meta.url).pathname

export default defineConfig({
  plugins: [
    styleX({ aliases: { '@/*': [SRC + '/*'] } }),
    TanStackRouterVite({ autoCodeSplitting: true }),
    react(),
  ],
  resolve: {
    alias: { '@': SRC },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, ''),
      },
    },
  },
  test: {
    environment: 'happy-dom',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
  },
})
