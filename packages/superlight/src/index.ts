import type { Root } from 'hast'
import {
  createHighlighterCore,
  HighlighterError,
  isSpecialLang,
  type CodeToHastOptions,
  type CodeToTokensOptions,
  type HighlighterGeneric,
  type HighlighterOptions,
  type Language,
  type LanguageInput,
  type Theme,
  type ThemeInput,
  type TokensResult,
} from 'lezer-highlighter'
import type { BundledThemeName } from 'lezer-themes'

import { bundledLanguagesInfo, type BundledLanguage } from './langs.gen.ts'
import { bundledThemesInfo } from './themes.gen.ts'

export * from './core.ts'
export { bundledLanguagesInfo, bundledThemesInfo, type BundledLanguage }

export type BundledTheme = BundledThemeName
export type Highlighter = HighlighterGeneric<BundledLanguage, BundledTheme>

type L = BundledLanguage
type T = BundledTheme

/**
 * A map from the name or an alias of a language to a function that imports it.
 */
export const bundledLanguages: Record<L, () => Promise<{ default: Language }>> =
  /* @__PURE__ */ Object.fromEntries(
    /* @__PURE__ */ bundledLanguagesInfo.flatMap((info) => {
      return [info.id, ...(info.aliases ?? [])].map((name) => [name, info.import])
    }),
  ) as Record<L, () => Promise<{ default: Language }>>

/**
 * A map from the name of a theme to a function that imports it.
 */
export const bundledThemes: Record<T, () => Promise<{ default: Theme }>> =
  /* @__PURE__ */ Object.fromEntries(
    /* @__PURE__ */ bundledThemesInfo.map((info) => [info.id, info.import]),
  ) as Record<T, () => Promise<{ default: Theme }>>

function resolveLanguage(lang: LanguageInput | string): LanguageInput {
  if (typeof lang !== 'string') {
    return lang
  }
  if (isSpecialLang(lang)) {
    return []
  }
  if (!Object.hasOwn(bundledLanguages, lang)) {
    throw new HighlighterError(`Language \`${lang}\` is not included in this bundle`)
  }
  return bundledLanguages[lang as L]
}

function resolveTheme(theme: ThemeInput | string): ThemeInput[] {
  if (typeof theme !== 'string') {
    return [theme]
  }
  if (theme === 'none') {
    return []
  }
  if (!Object.hasOwn(bundledThemes, theme)) {
    throw new HighlighterError(`Theme \`${theme}\` is not included in this bundle`)
  }
  return [bundledThemes[theme as T]]
}

/**
 * Creates a highlighter that loads the bundled languages and themes by name.
 */
export async function createHighlighter(options: HighlighterOptions<L, T>): Promise<Highlighter> {
  const { langs, themes, ...rest } = options
  const langAlias = rest.langAlias ?? {}
  const core = await createHighlighterCore(rest)
  const highlighter: Highlighter = {
    ...core,
    loadLanguage: async (...langs) => {
      await core.loadLanguage(
        ...langs.map((lang) => {
          return resolveLanguage(typeof lang === 'string' ? (langAlias[lang] ?? lang) : lang)
        }),
      )
    },
    loadTheme: async (...themes) => {
      await core.loadTheme(...themes.flatMap(resolveTheme))
    },
  }
  await Promise.all([
    highlighter.loadLanguage(...(langs as L[])),
    highlighter.loadTheme(...(themes as T[])),
  ])
  return highlighter
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/constructors/bundle-factory.ts#L175-L207
let singleton: Promise<Highlighter> | undefined

/**
 * Returns the highlighter that the shorthand functions share, after it loads
 * the languages and themes in the options.
 */
export async function getSingletonHighlighter(
  options: Partial<HighlighterOptions<L, T>> = {},
): Promise<Highlighter> {
  singleton ??= createHighlighter({ langs: [], themes: [] })
  const highlighter = await singleton
  await Promise.all([
    highlighter.loadLanguage(...((options.langs ?? []) as L[])),
    highlighter.loadTheme(...((options.themes ?? []) as T[])),
  ])
  return highlighter
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/utils/strings.ts#L5
const CODE_FENCE = /(?:```|~~~)([\w-]+)/g

async function loadFor(code: string, options: CodeToTokensOptions<L, T>): Promise<Highlighter> {
  const fenced = [...code.matchAll(CODE_FENCE)].map((match) => match[1].toLowerCase())
  return await getSingletonHighlighter({
    langs: [
      options.lang ?? 'text',
      ...fenced.filter((lang) => Object.hasOwn(bundledLanguages, lang)),
    ],
    themes: 'theme' in options ? [options.theme] : (Object.values(options.themes) as T[]),
  })
}

export async function codeToHtml(code: string, options: CodeToHastOptions<L, T>): Promise<string> {
  return (await loadFor(code, options)).codeToHtml(code, options)
}

export async function codeToHast(code: string, options: CodeToHastOptions<L, T>): Promise<Root> {
  return (await loadFor(code, options)).codeToHast(code, options)
}

export async function codeToTokens(
  code: string,
  options: CodeToTokensOptions<L, T>,
): Promise<TokensResult> {
  return (await loadFor(code, options)).codeToTokens(code, options)
}
