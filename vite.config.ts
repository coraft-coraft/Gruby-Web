import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import styleX from '@stylexjs/unplugin/vite'
import { defineConfig } from 'vite'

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
  test: {
    environment: 'happy-dom',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
  },
})
