import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  // Four pages: the portfolio, VoicePilot, EduBus and Masroufi.
  build: { rollupOptions: { input: ['index.html', 'voicepilot.html', 'edubus/index.html', 'masroufi/index.html'] } },
})
