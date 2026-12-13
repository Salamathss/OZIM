import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { api } from './server.ts'
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'ozim-api',
      configureServer(server) {
        server.middlewares.use('/api', api)
      },
      configurePreviewServer(server) {
        server.middlewares.use('/api', api)
      },
    },
  ],
  server: {
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.data/**', '**/output/**'] },
  },
})
