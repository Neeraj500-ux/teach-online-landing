import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'preload-entry',
      apply: 'build',
      // Start the entry download before the browser reads the inline Tailwind CSS.
      transformIndexHtml(_, { chunk }) {
        return [{
          tag: 'link',
          attrs: { rel: 'modulepreload', href: `/${chunk.fileName}`, crossorigin: true },
          injectTo: 'head-prepend',
        }]
      },
    },
  ],
})
