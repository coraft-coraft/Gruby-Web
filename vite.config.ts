import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import styleX from '@stylexjs/unplugin/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    styleX(),
    TanStackRouterVite({ autoCodeSplitting: true }),
    react(),
  ],
})
