import {
  transformerMetaHighlight,
  transformerNotationDiff,
  transformerNotationHighlight,
} from '@shikijs/transformers'
import type { Element } from 'hast'
import * as shiki from 'shiki'
import { describe, expect, it } from 'vitest'

import * as superlight from '../src/index.ts'
import type { BundledTheme, RenderOptions, ThemeOptions } from '../src/index.ts'

type Options = ThemeOptions<BundledTheme> & Omit<RenderOptions, 'transformers'>

const TEXT = 'first line\r\n\n  third <line> & "more"\n'

const DUAL = { light: 'vitesse-light', dark: 'vitesse-dark' } as const

const OPTIONS: Record<string, Options> = {
  'single theme': { theme: 'github-dark' },
  'no theme': { theme: 'none' },
  'dual themes': { themes: DUAL },
  'three themes': { themes: { ...DUAL, dim: 'github-dark' } },
  'dark default color': { themes: DUAL, defaultColor: 'dark' },
  'no default color': { themes: DUAL, defaultColor: false },
  'light-dark() default color': { themes: DUAL, defaultColor: 'light-dark()' },
  'css variable prefix': { themes: DUAL, cssVariablePrefix: '--s-' },
  'inline structure': { theme: 'github-dark', structure: 'inline' },
  meta: { theme: 'github-dark', meta: { 'data-title': 'a "b"', _hidden: 1 } },
}

const SHIKI_NAMES = { rootClass: 'shiki', cssVariablePrefix: '--shiki-' }

function listLines(root: { children: unknown[] }): { class: unknown; text: string }[] {
  const pre = root.children[0] as Element
  const code = pre.children[0] as Element
  const lines = code.children.filter((child): child is Element => child.type === 'element')
  return lines.map((line) => ({ class: line.properties.class, text: getText(line) }))
}

function getText(element: Element): string {
  const texts = element.children.map((child) => {
    return child.type === 'text' ? child.value : child.type === 'element' ? getText(child) : ''
  })
  return texts.join('')
}

describe('output of plain text', () => {
  it.each(Object.entries(OPTIONS))('matches Shiki with %s', async (_name, options) => {
    const expected = await shiki.codeToHtml(TEXT, { ...options, lang: 'text' })
    const html = await superlight.codeToHtml(TEXT, { ...SHIKI_NAMES, ...options, lang: 'text' })
    expect(html).toBe(expected)
  })
})

describe('output of highlighted code', () => {
  const code =
    'const a = 1 // [!code ++]\nconst b = "<&>" // [!code highlight]\n\nexport { a, b }\n'

  it.each(Object.entries(OPTIONS))('has the root of Shiki with %s', async (_name, options) => {
    const expected = await shiki.codeToHast(code, { ...options, lang: 'js' })
    const root = await superlight.codeToHast(code, { ...SHIKI_NAMES, ...options, lang: 'js' })
    expect(root.children.length > 1).toBe(expected.children.length > 1)
    if (options.structure !== 'inline') {
      expect((root.children[0] as Element).properties).toEqual(
        (expected.children[0] as Element).properties,
      )
    }
  })

  it('runs the transformers of Shiki', async () => {
    const transformers = [
      transformerNotationDiff(),
      transformerNotationHighlight(),
      transformerMetaHighlight(),
    ]
    const options = {
      lang: 'js',
      theme: 'github-dark',
      meta: { __raw: '{4}' },
      transformers,
    } as const
    const expected = await shiki.codeToHast(code, options)
    const root = await superlight.codeToHast(code, { ...SHIKI_NAMES, ...options })
    expect((root.children[0] as Element).properties.class).toEqual(
      (expected.children[0] as Element).properties.class,
    )
    expect(listLines(root)).toEqual(listLines(expected))
    expect(listLines(root)).toEqual([
      { class: ['line', 'diff', 'add'], text: 'const a = 1' },
      { class: ['line', 'highlighted'], text: 'const b = "<&>"' },
      { class: 'line', text: '' },
      { class: ['line', 'highlighted'], text: 'export { a, b }' },
      { class: 'line', text: '' },
    ])
  })
})

describe('bundled languages', () => {
  const UNSUPPORTED = [
    'ahk2',
    'angular-ts',
    'desktop',
    'f',
    'f77',
    'for',
    'fortran-fixed-form',
    'glimmer-js',
    'glimmer-ts',
    'gjs',
    'gts',
    'jsonc',
    'jsonl',
    'mips',
    'mipsasm',
    'nextflow-groovy',
    'objective-cpp',
    'plsql',
    'riscv',
    'systemd',
    'ts-tags',
    'lit',
    'verilog',
    'vue-html',
  ]

  it('has every language name of Shiki, except the unsupported ones', () => {
    const missing = Object.keys(shiki.bundledLanguages).filter((name) => {
      return !Object.hasOwn(superlight.bundledLanguages, name)
    })
    expect(missing.toSorted()).toEqual(UNSUPPORTED.toSorted())
  })

  it('resolves a Shiki alias to the language that Shiki resolves it to', () => {
    const differences = shiki.bundledLanguagesInfo.flatMap((info) => {
      const lang = superlight.bundledLanguagesInfo.find((lang) => lang.id === info.id)
      return (info.aliases ?? []).filter((alias) => {
        return (
          lang && superlight.bundledLanguages[alias as superlight.BundledLanguage] !== lang.import
        )
      })
    })
    expect(differences).toEqual(['properties'])
  })
})

describe('bundled themes', () => {
  it('has every theme of Shiki, except aurora-x', () => {
    const missing = Object.keys(shiki.bundledThemes).filter((name) => {
      return !Object.hasOwn(superlight.bundledThemes, name)
    })
    expect(missing).toEqual(['aurora-x'])
  })
})
