import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node: .url'

export default defineConfig({
  base: '/Modernizarestouquedecarros-main/',
  build: {
    outDir: 'docs',
  },
  plugins: [react(), tailwindcss()],
})

