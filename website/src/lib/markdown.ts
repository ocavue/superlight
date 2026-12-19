import { satteri } from '@astrojs/markdown-satteri'
import { createHighlighterCoreSync, type Transformer } from 'superlight/core'
import bash from 'superlight/langs/bash'
import css from 'superlight/langs/css'
import diff from 'superlight/langs/diff'
import html from 'superlight/langs/html'
import typescript from 'superlight/langs/typescript'
import vitesseDark from 'superlight/themes/vitesse-dark'
import vitesseLight from 'superlight/themes/vitesse-light'

const highlighter = createHighlighterCoreSync({
  langs: [bash, css, diff, html, typescript],
  themes: [vitesseLight, vitesseDark],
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
            themes: { light: vitesseLight, dark: vitesseDark },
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
