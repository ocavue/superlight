import type { Parser } from '@lezer/common'
import { DefaultMap } from '@ocavue/utils'

import { codeToHast } from './hast.ts'
import { codeToHtml } from './html.ts'
import { createStyleLookup, type StyleLookup } from './tokenize.ts'
import { codeToTokens, codeToTokensBase, type HighlighterContext } from './tokens.ts'
import type {
  HighlighterCore,
  HighlighterCoreOptions,
  HighlighterCoreSyncOptions,
  Language,
  Theme,
} from './types.ts'
import { NONE_THEME, resolveInput, HighlighterError } from './utils.ts'

export function createHighlighterCoreSync(
  options: HighlighterCoreSyncOptions = {},
): HighlighterCore {
  const langAlias = options.langAlias ?? {}
  const langs = new Map<string, Language>()
  const themes = new Map<string, Theme>()
  const parsers = new DefaultMap<Language, Parser>((lang) => {
    return lang.nest ? lang.nest(getParser) : lang.parser
  })
  const styleLookups = new Map<string, StyleLookup>()
  let isDisposed = false

  function ensureNotDisposed(): void {
    if (isDisposed) {
      throw new HighlighterError('The highlighter has been disposed')
    }
  }

  function loadLanguageSync(...inputs: (Language | Language[])[]): void {
    ensureNotDisposed()
    for (const lang of inputs.flat()) {
      for (const name of [lang.name, ...(lang.aliases ?? [])]) {
        langs.set(name, lang)
      }
    }
  }

  function loadThemeSync(...inputs: Theme[]): void {
    ensureNotDisposed()
    for (const theme of inputs) {
      themes.set(theme.name, theme)
    }
    styleLookups.clear()
  }

  function getParser(name: string): Parser | undefined {
    const lang = langs.get(langAlias[name] ?? name)
    if (!lang) {
      return undefined
    }
    return parsers.get(lang)
  }

  function getLanguage(name: string): Language {
    ensureNotDisposed()
    const lang = langs.get(langAlias[name] ?? name)
    if (!lang) {
      throw new HighlighterError(`Language \`${name}\` not found, you may need to load it first`)
    }
    return lang
  }

  function getTheme(name: string | Theme): Theme {
    ensureNotDisposed()
    if (name === 'none') {
      return NONE_THEME
    }
    if (typeof name !== 'string') {
      if (themes.get(name.name) !== name) {
        loadThemeSync(name)
      }
      return name
    }
    const theme = themes.get(name)
    if (!theme) {
      throw new HighlighterError(`Theme \`${name}\` not found, you may need to load it first`)
    }
    return theme
  }

  const highlighterContext: HighlighterContext = {
    rootClass: options.rootClass ?? 'lz',
    cssVariablePrefix: options.cssVariablePrefix ?? '--lz-',
    getTheme,
    getLoadedThemes: () => [...themes.keys()],
    parse: (code, lang) => getParser(getLanguage(lang).name)!.parse(code),
    getStyleLookup: (themes) => {
      const key = themes.map((theme) => theme.name).join('\n')
      let styleLookup = styleLookups.get(key)
      if (!styleLookup) {
        styleLookup = createStyleLookup(themes)
        styleLookups.set(key, styleLookup)
      }
      return styleLookup
    },
  }

  loadLanguageSync(...(options.langs ?? []))
  loadThemeSync(...(options.themes ?? []))

  return {
    codeToHtml: (code, options) => codeToHtml(highlighterContext, code, options),
    codeToHast: (code, options) => codeToHast(highlighterContext, code, options),
    codeToTokens: (code, options) => codeToTokens(highlighterContext, code, options),
    codeToTokensBase: (code, options) => codeToTokensBase(highlighterContext, code, options),
    loadLanguage: async (...inputs) => {
      loadLanguageSync(...(await Promise.all(inputs.map(resolveInput))))
    },
    loadTheme: async (...inputs) => {
      loadThemeSync(...(await Promise.all(inputs.map(resolveInput))))
    },
    getTheme,
    getLoadedLanguages: () => {
      ensureNotDisposed()
      return [...langs.keys()]
    },
    getLoadedThemes: () => {
      ensureNotDisposed()
      return [...themes.keys()]
    },
    dispose: () => {
      isDisposed = true
      langs.clear()
      themes.clear()
      parsers.clear()
      styleLookups.clear()
    },
  }
}

export async function createHighlighterCore(
  options: HighlighterCoreOptions = {},
): Promise<HighlighterCore> {
  const { langs = [], themes = [], ...rest } = options
  const highlighter = createHighlighterCoreSync(rest)
  await Promise.all([highlighter.loadLanguage(...langs), highlighter.loadTheme(...themes)])
  return highlighter
}
