import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue(), {
    name: 'pages-social-preview',
    transformIndexHtml(html) {
      const url = process.env.PAGES_URL || 'https://shalom-lab.github.io/awesome-prompt/'
      return html.replaceAll('__SITE_URL__', url.replace(/\/?$/, '/'))
    }
  }],
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
      },
    },
  },
  publicDir: 'public',
}) 