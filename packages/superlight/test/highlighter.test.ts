import { toHtml } from 'hast-util-to-html'
import { describe, expect, it } from 'vitest'

import {
  createHighlighterCore,
  createHighlighterCoreSync,
  FontStyle,
  type RenderOptions,
  type ThemeOptions,
} from '../src/core.ts'
import { codeToHtml, createHighlighter } from '../src/index.ts'
import html from '../src/langs/html.ts'
import javascript from '../src/langs/javascript.ts'
import markdown from '../src/langs/markdown.ts'
import mdc from '../src/langs/mdc.ts'
import mdx from '../src/langs/mdx.ts'
import githubDark from '../src/themes/github-dark.ts'
import githubLight from '../src/themes/github-light.ts'

function createTestHighlighter() {
  return createHighlighterCoreSync({
    langs: [javascript, markdown],
    themes: [githubDark, githubLight],
  })
}

describe('codeToTokensBase', () => {
  it('returns the tokens of each line', () => {
    const highlighter = createTestHighlighter()
    const tokens = highlighter.codeToTokensBase('let a = 1\r\n\n// *b*', {
      lang: 'javascript',
      theme: 'github-dark',
    })
    expect(tokens).toEqual([
      [
        { content: 'let', offset: 0, color: '#f97583', fontStyle: FontStyle.None },
        { content: ' ', offset: 3, color: '#e1e4e8', fontStyle: FontStyle.None },
        { content: 'a', offset: 4, color: '#ffab70', fontStyle: FontStyle.None },
        { content: ' ', offset: 5, color: '#e1e4e8', fontStyle: FontStyle.None },
        { content: '=', offset: 6, color: '#f97583', fontStyle: FontStyle.None },
        { content: ' ', offset: 7, color: '#e1e4e8', fontStyle: FontStyle.None },
        { content: '1', offset: 8, color: '#79b8ff', fontStyle: FontStyle.None },
      ],
      [],
      [{ content: '// *b*', offset: 12, color: '#6a737d', fontStyle: FontStyle.None }],
    ])
  })

  it('returns the font style of a token', () => {
    const highlighter = createTestHighlighter()
    const tokens = highlighter.codeToTokensBase('*a* **b** ~~c~~', {
      lang: 'markdown',
      theme: 'github-dark',
    })
    const styles = Object.fromEntries(tokens[0].map((token) => [token.content, token.fontStyle]))
    expect(styles).toMatchObject({
      a: FontStyle.Italic,
      b: FontStyle.Bold,
      c: FontStyle.Strikethrough,
    })
  })

  it('splits a token that spans lines', () => {
    const highlighter = createTestHighlighter()
    const tokens = highlighter.codeToTokensBase('/* a\r\n\r\n b */', {
      lang: 'javascript',
      theme: 'github-dark',
    })
    expect(tokens.map((line) => line.map((token) => [token.content, token.offset]))).toEqual([
      [['/* a', 0]],
      [],
      [[' b */', 8]],
    ])
  })

  it('returns one token for each line of plain text', () => {
    const highlighter = createTestHighlighter()
    expect(highlighter.codeToTokensBase('a\n\nb', { lang: 'text', theme: 'github-dark' })).toEqual([
      [{ content: 'a', offset: 0 }],
      [{ content: '', offset: 2 }],
      [{ content: 'b', offset: 3 }],
    ])
  })

  it('uses the first loaded theme by default', () => {
    const highlighter = createTestHighlighter()
    const tokens = highlighter.codeToTokensBase('let', { lang: 'javascript' })
    expect(tokens[0][0].color).toBe('#f97583')
  })
})

describe('grammarContextCode', () => {
  it('parses the code after the context code', () => {
    const highlighter = createTestHighlighter()
    const tokens = highlighter.codeToTokensBase('b */ let', {
      lang: 'javascript',
      theme: 'github-dark',
      grammarContextCode: '/* a\n',
    })
    expect(tokens).toEqual([
      [
        { content: 'b */', offset: 0, color: '#6a737d', fontStyle: FontStyle.None },
        { content: ' ', offset: 4, color: '#e1e4e8', fontStyle: FontStyle.None },
        { content: 'let', offset: 5, color: '#f97583', fontStyle: FontStyle.None },
      ],
    ])
  })
})

describe('tree', () => {
  it('highlights the tree of a language that is not loaded', () => {
    const highlighter = createHighlighterCoreSync({ themes: [githubDark] })
    const tokens = highlighter.codeToTokensBase('let', {
      lang: 'javascript',
      theme: 'github-dark',
      tree: javascript.parser.parse('let'),
    })
    expect(tokens).toEqual([
      [{ content: 'let', offset: 0, color: '#f97583', fontStyle: FontStyle.None }],
    ])
  })
})

describe('codeToHtml', () => {
  const code = 'const a = `<${1}>` // "b"\n\n\tif (a) {\n\t\treturn /x&y/\n\t}\n'

  const options: Record<string, ThemeOptions & RenderOptions> = {
    'single theme': { theme: 'github-dark' },
    'dual themes': { themes: { light: 'github-light', dark: 'github-dark' } },
    'light-dark()': {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'light-dark()',
    },
    'inline structure': { theme: 'github-dark', structure: 'inline' },
  }

  it.each(Object.entries(options))('renders the HTML of codeToHast with %s', (_name, options) => {
    const highlighter = createTestHighlighter()
    const html = highlighter.codeToHtml(code, { ...options, lang: 'javascript' })
    const root = highlighter.codeToHast(code, { ...options, lang: 'javascript' })
    expect(html).toBe(toHtml(root))
  })

  it('renders a theme object that is not loaded', () => {
    const highlighter = createHighlighterCoreSync({ langs: [javascript] })
    const html = highlighter.codeToHtml('let', { lang: 'javascript', theme: githubLight })
    expect(html).toBe(
      '<pre class="lz github-light" style="background-color:#ffffff;color:#24292e" tabindex="0"><code><span class="line"><span style="color:#d73a49">let</span></span></code></pre>',
    )
  })

  it('runs the hooks of a transformer', () => {
    const highlighter = createTestHighlighter()
    const calls: string[] = []
    const html = highlighter.codeToHtml('a', {
      lang: 'javascript',
      theme: 'github-dark',
      transformers: [
        {
          preprocess: (code) => `${code}\nb`,
          tokens(tokens) {
            calls.push(`tokens ${tokens.length} ${this.source}`)
          },
          span(hast, line, col) {
            calls.push(`span ${line}:${col}`)
            hast.properties['data-col'] = col
          },
          line(hast, line) {
            this.addClassToHast(hast, `line-${line}`)
          },
          code(hast) {
            hast.properties.id = 'code'
          },
          pre(hast) {
            delete hast.properties.style
            delete hast.properties.tabindex
          },
          root(hast) {
            calls.push(`root ${hast.children.length}`)
          },
          postprocess: (html) => `<div>${html}</div>`,
        },
      ],
    })
    expect(calls).toEqual(['tokens 2 a\nb', 'span 1:0', 'span 2:0', 'root 1'])
    expect(html).toBe(
      '<div><pre class="lz github-dark"><code id="code"><span class="line line-1"><span style="color:#e1e4e8" data-col="0">a</span></span>\n<span class="line line-2"><span style="color:#e1e4e8" data-col="0">b</span></span></code></pre></div>',
    )
  })

  it('orders the transformers by enforce', () => {
    const highlighter = createTestHighlighter()
    const html = highlighter.codeToHtml('', {
      lang: 'text',
      theme: 'none',
      transformers: [
        { enforce: 'post', postprocess: (html) => `${html}3` },
        { postprocess: (html) => `${html}2` },
        { enforce: 'pre', postprocess: () => '1' },
      ],
    })
    expect(html).toBe('123')
  })
})

describe('languages', () => {
  it('resolves the aliases of a language', () => {
    const highlighter = createTestHighlighter()
    expect(highlighter.getLoadedLanguages()).toEqual([
      'javascript',
      'js',
      'cjs',
      'mjs',
      'markdown',
      'md',
    ])
  })

  it('resolves the langAlias option', () => {
    const highlighter = createHighlighterCoreSync({
      langs: [javascript],
      themes: [githubDark],
      langAlias: { mine: 'js' },
    })
    const tokens = highlighter.codeToTokensBase('let', { lang: 'mine', theme: 'github-dark' })
    expect(tokens[0][0].color).toBe('#f97583')
  })

  it('throws for a language that is not loaded', () => {
    const highlighter = createTestHighlighter()
    expect(() => highlighter.codeToHtml('', { lang: 'rust', theme: 'github-dark' })).toThrow(
      'Language `rust` not found, you may need to load it first',
    )
  })

  it('loads the inputs that createHighlighterCore gets', async () => {
    const highlighter = await createHighlighterCore({
      langs: [import('../src/langs/css.ts'), () => import('../src/langs/json.ts'), javascript],
      themes: [import('../src/themes/nord.ts'), githubDark],
    })
    expect(highlighter.getLoadedLanguages()).toEqual([
      'css',
      'json',
      'javascript',
      'js',
      'cjs',
      'mjs',
    ])
    expect(highlighter.getLoadedThemes()).toEqual(['nord', 'github-dark'])
  })

  it('highlights fenced code in a loaded language', () => {
    const highlighter = createTestHighlighter()
    const options = { lang: 'markdown', theme: 'github-dark' }
    const [, js] = highlighter.codeToTokensBase('```js {1}\nlet\n```', options)
    const [, rust] = highlighter.codeToTokensBase('```rust\nlet\n```', options)
    expect(js).toEqual([
      { content: 'let', offset: 10, color: '#f97583', fontStyle: FontStyle.None },
    ])
    expect(rust[0].color).not.toBe('#f97583')
  })

  it.each([mdx, mdc])('highlights fenced code in $name', (lang) => {
    const highlighter = createHighlighterCoreSync({
      langs: [javascript, lang],
      themes: [githubDark],
    })
    const [, js] = highlighter.codeToTokensBase('```js\nlet\n```', {
      lang: lang.name,
      theme: 'github-dark',
    })
    expect(js).toEqual([{ content: 'let', offset: 6, color: '#f97583', fontStyle: FontStyle.None }])
  })

  it('highlights the scripts and the styles of HTML', () => {
    const highlighter = createHighlighterCoreSync({ langs: [html], themes: [githubDark] })
    const tokens = highlighter
      .codeToTokensBase('<script>let</script>\n<style>a{}</style>', {
        lang: 'html',
        theme: 'github-dark',
      })
      .flat()
    expect(tokens.find((token) => token.content === 'let')?.color).toBe('#f97583')
    expect(tokens.find((token) => token.content === 'a')?.color).toBe('#85e89d')
  })
})

describe('themes', () => {
  it('uses the names of the highlighter options', async () => {
    const highlighter = await createHighlighter({
      langs: ['js'],
      themes: ['github-light', 'github-dark'],
      rootClass: 'shiki',
      cssVariablePrefix: '--shiki-',
    })
    const options = { lang: 'js', themes: { light: 'github-light', dark: 'github-dark' } }
    expect(highlighter.codeToHtml('let', options)).toBe(
      '<pre class="shiki shiki-themes github-light github-dark" style="background-color:#ffffff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8" tabindex="0"><code><span class="line"><span style="color:#d73a49;--shiki-dark:#f97583">let</span></span></code></pre>',
    )
    expect(highlighter.codeToHtml('let', { ...options, rootClass: 'a' })).toContain(
      '<pre class="a a-themes ',
    )
  })

  it('throws for a theme that is not loaded', () => {
    const highlighter = createTestHighlighter()
    expect(() => highlighter.codeToHtml('', { lang: 'text', theme: 'nord' })).toThrow(
      'Theme `nord` not found, you may need to load it first',
    )
  })

  it('throws for themes without the default color', () => {
    const highlighter = createTestHighlighter()
    expect(() => {
      highlighter.codeToHtml('', { lang: 'text', themes: { dark: 'github-dark' } })
    }).toThrow('`themes` option must contain the defaultColor key `light`')
  })
})

describe('dispose', () => {
  it('makes the highlighter throw', () => {
    const highlighter = createTestHighlighter()
    highlighter.dispose()
    expect(() => highlighter.getLoadedLanguages()).toThrow('The highlighter has been disposed')
  })
})

describe('createHighlighter', () => {
  it('loads bundled languages and themes by name', async () => {
    const highlighter = await createHighlighter({ langs: ['ts', 'text'], themes: ['nord', 'none'] })
    expect(highlighter.getLoadedLanguages()).toEqual(['typescript', 'ts', 'cts', 'mts'])
    expect(highlighter.getLoadedThemes()).toEqual(['nord'])
    await highlighter.loadLanguage('yml')
    expect(highlighter.getLoadedLanguages()).toContain('yaml')
  })

  it('throws for a name that is not bundled', async () => {
    await expect(createHighlighter({ langs: ['nope'], themes: [] })).rejects.toThrow(
      'Language `nope` is not included in this bundle',
    )
    await expect(createHighlighter({ langs: [], themes: ['nope'] })).rejects.toThrow(
      'Theme `nope` is not included in this bundle',
    )
  })
})

describe('shorthands', () => {
  it('loads the language, the theme, and the languages of fenced code', async () => {
    const html = await codeToHtml('~~~py\nNone\n~~~', { lang: 'md', theme: 'github-light' })
    expect(html).toContain('<span style="color:#005cc5">None</span>')
  })
})
