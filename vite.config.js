import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 用户站点：https://evilbof.github.io/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
})
