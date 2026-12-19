import stylex from '@stylexjs/unplugin'
import { defineConfig } from 'astro/config'

import { markdownProcessor } from './src/lib/markdown.ts'

export default defineConfig({
  build: {
    inlineStylesheets: 'never',
  },
  markdown: {
    syntaxHighlight: false,
    processor: markdownProcessor,
  },
  redirects: {
    '/docs': '/docs/quick-start/',
    '/quick-start': '/docs/quick-start/',
  },
  vite: {
    plugins: [stylex.vite({ useCSSLayers: true, lightningcssOptions: { minify: true } })],
  },
})
