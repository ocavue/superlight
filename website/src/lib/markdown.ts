import { satteri } from '@astrojs/markdown-satteri'
import { createHighlighter, type Transformer } from 'superlight'

const highlighter = await createHighlighter({
  langs: ['bash', 'css', 'diff', 'html', 'typescript'],
  themes: ['vitesse-light', 'vitesse-dark'],
})

const diffTransformer: Transformer = {
  name: 'diff',
  line(element, line) {
    if (this.options.lang !== 'diff') {
      return
    }
    const text = this.tokens[line - 1].map((token) => token.content).join('')
    if (text.startsWith('+')) {
      this.addClassToHast(element, 'diff-added')
    } else if (text.startsWith('-')) {
      this.addClassToHast(element, 'diff-removed')
    }
  },
}

const LANGUAGE_CLASS = /^language-(.+)$/

function getLang(className: unknown): string {
  const classes = Array.isArray(className) ? className : []
  return classes.map((name) => LANGUAGE_CLASS.exec(String(name))?.[1]).find(Boolean) ?? 'text'
}

export const markdownProcessor: ReturnType<typeof satteri> = satteri({
  hastPlugins: [
    {
      name: 'superlight',
      element: {
        filter: ['pre'],
        visit: (pre, context) => {
          const code = pre.children[0]
          if (code?.type !== 'element' || code.tagName !== 'code') {
            return
          }
          const root = highlighter.codeToHast(context.textContent(code).trimEnd(), {
            lang: getLang(code.properties.className),
            themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
            defaultColor: false,
            cssVariablePrefix: '--c-',
            transformers: [diffTransformer],
          })
          return {
            type: 'element',
            tagName: 'div',
            properties: { className: ['code-block'] },
            children: root.children as typeof pre.children,
          }
        },
      },
    },
  ],
})
