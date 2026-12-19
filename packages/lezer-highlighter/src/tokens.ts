import type { Tree } from '@lezer/common'
import { DefaultMap } from '@ocavue/utils'

import { tokenizeTree, type ClassToken, type StyleLookup } from './tokenize.ts'
import type {
  CodeToTokensBaseOptions,
  CodeToTokensOptions,
  MultipleThemesOptions,
  ParseOptions,
  SingleThemeOptions,
  Theme,
  ThemedToken,
  TokensResult,
  TokenStyle,
} from './types.ts'
import { FontStyle, HighlighterError, isSpecialLang, NONE_THEME, splitLines } from './utils.ts'

export interface HighlighterContext {
  parse: (code: string, lang: string) => Tree
  getTheme: (name: string | Theme) => Theme
  getLoadedThemes: () => string[]
  getStyleLookup: (themes: Theme[]) => StyleLookup
  rootClass: string
  cssVariablePrefix: string
}

type TokenProps = Omit<ThemedToken, 'content' | 'offset'>

export interface Tokenized {
  lines: ClassToken[][]
  getProps: (classes: string) => TokenProps
  root: Omit<TokensResult, 'tokens'>
}

interface ResolvedThemes {
  themes: Theme[]
  root: Tokenized['root']
  getProps: (styles: readonly TokenStyle[]) => TokenProps
}

const NO_PROPS: TokenProps = {}

type AnyThemeOptions = Partial<SingleThemeOptions> & Partial<MultipleThemesOptions>

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/utils/tokens.ts#L228-L249
export function getStyleObject(style: TokenStyle): Record<string, string> {
  const css: Record<string, string> = {}
  const { color, fontStyle = FontStyle.None } = style
  if (color) {
    css.color = color
  }
  if (fontStyle & FontStyle.Italic) {
    css['font-style'] = 'italic'
  }
  if (fontStyle & FontStyle.Bold) {
    css['font-weight'] = 'bold'
  }
  const decorations = [
    fontStyle & FontStyle.Underline && 'underline',
    fontStyle & FontStyle.Strikethrough && 'line-through',
  ].filter(Boolean)
  if (decorations.length > 0) {
    css['text-decoration'] = decorations.join(' ')
  }
  return css
}

type DefaultColor = MultipleThemesOptions['defaultColor']

function joinLightDark(colors: string[], values: (string | undefined)[]): string {
  const light = colors.indexOf('light')
  const dark = colors.indexOf('dark')
  if (light === -1 || dark === -1) {
    throw new HighlighterError(
      'When using `defaultColor: "light-dark()"`, you must provide both `light` and `dark` themes',
    )
  }
  return `light-dark(${values[light] || 'inherit'}, ${values[dark] || 'inherit'})`
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/utils/tokens.ts#L146-L226
/**
 * Returns the inline style of a token for several themes. The default theme
 * sets `color`. Every other value goes into a CSS variable.
 */
function mergeStyles(
  tokenStyles: readonly TokenStyle[],
  colors: string[],
  prefix: string,
  defaultColor: DefaultColor,
): Record<string, string> {
  const styles = tokenStyles.map(getStyleObject)
  const keys = new Set(styles.flatMap((style) => Object.keys(style)))
  const isLightDark = defaultColor === 'light-dark()' && colors.length > 1
  const merged: Record<string, string> = {}
  for (const [index, style] of styles.entries()) {
    for (const key of keys) {
      const value = style[key] || 'inherit'
      const variable = prefix + colors[index] + (key === 'color' ? '' : `-${key}`)
      if (index > 0 || !defaultColor || key !== 'color') {
        merged[variable] = value
      } else if (isLightDark) {
        merged.color = joinLightDark(
          colors,
          styles.map((style) => style.color),
        )
        merged[variable] = value
      } else {
        merged.color = value
      }
    }
  }
  return merged
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/highlight/code-to-tokens.ts#L139-L174
/**
 * Returns the value of `color` or `background-color` of the root element for
 * several themes.
 */
function mergeRootColors(
  values: string[],
  colors: string[],
  prefix: string,
  suffix: string,
  defaultColor: DefaultColor,
): string {
  const parts = colors.map((color, index) => {
    const variable = `${prefix}${color}${suffix}:${values[index] || 'inherit'}`
    if (index > 0 || !defaultColor) {
      return variable
    }
    if (defaultColor === 'light-dark()' && colors.length > 1) {
      return `${joinLightDark(colors, values)};${variable}`
    }
    return values[index] || 'inherit'
  })
  return parts.join(';')
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/highlight/code-to-tokens.ts#L13-L137
function resolveThemes(
  highlighterContext: HighlighterContext,
  options: AnyThemeOptions,
): ResolvedThemes {
  if (!options.themes) {
    const theme = highlighterContext.getTheme(
      options.theme ?? highlighterContext.getLoadedThemes()[0],
    )
    return {
      themes: theme === NONE_THEME ? [] : [theme],
      root: { fg: theme.fg, bg: theme.bg, themeName: theme.name },
      getProps: (styles) => styles[0],
    }
  }

  const { defaultColor = 'light' } = options
  const prefix = options.cssVariablePrefix ?? highlighterContext.cssVariablePrefix
  const entries = Object.entries(options.themes)
    .flatMap(([color, theme]): [string, Theme][] => {
      return theme ? [[color, highlighterContext.getTheme(theme)]] : []
    })
    .toSorted(([a], [b]) => (a === defaultColor ? -1 : b === defaultColor ? 1 : 0))
  const colors = entries.map(([color]) => color)
  const themes = entries.map(([, theme]) => theme)
  if (defaultColor && defaultColor !== 'light-dark()' && !colors.includes(defaultColor)) {
    throw new HighlighterError(
      `\`themes\` option must contain the defaultColor key \`${defaultColor}\``,
    )
  }

  const fg = mergeRootColors(
    themes.map((theme) => theme.fg),
    colors,
    prefix,
    '',
    defaultColor,
  )
  const bg = mergeRootColors(
    themes.map((theme) => theme.bg),
    colors,
    prefix,
    '-bg',
    defaultColor,
  )
  return {
    themes,
    root: {
      fg,
      bg,
      themeName: themes.map((theme) => theme.name).join(' '),
      rootStyle: defaultColor ? undefined : `${fg};${bg}`,
    },
    getProps: (styles) => ({ htmlStyle: mergeStyles(styles, colors, prefix, defaultColor) }),
  }
}

/**
 * Returns the tokens of each line with the classes of the matched theme
 * rules, and a function that returns the style of a class string.
 */
export function tokenize(
  highlighterContext: HighlighterContext,
  code: string,
  options: ParseOptions & AnyThemeOptions,
): Tokenized {
  const { themes, root, getProps } = resolveThemes(highlighterContext, options)
  if (themes.length === 0 || (!options.tree && isSpecialLang(options.lang))) {
    const lines = splitLines(code).map(([content, offset]) => [{ content, offset, classes: '' }])
    return { lines, root, getProps: () => NO_PROPS }
  }

  const { highlighters, getStyles } = highlighterContext.getStyleLookup(themes)
  const context = options.grammarContextCode ?? ''
  const tree = options.tree ?? highlighterContext.parse(context + code, options.lang!)
  const propsByClasses = new DefaultMap<string, TokenProps>((classes) => {
    return getProps(getStyles(classes))
  })
  return {
    lines: tokenizeTree(context + code, tree, context.length, highlighters),
    root,
    getProps: (classes) => propsByClasses.get(classes),
  }
}

function createTokens({ lines, getProps }: Tokenized): ThemedToken[][] {
  return lines.map((line) => {
    return line.map(({ content, offset, classes }) => ({ content, offset, ...getProps(classes) }))
  })
}

export function codeToTokensBase(
  highlighterContext: HighlighterContext,
  code: string,
  options: CodeToTokensBaseOptions = {},
): ThemedToken[][] {
  return createTokens(tokenize(highlighterContext, code, { ...options, themes: undefined }))
}

export function codeToTokens(
  highlighterContext: HighlighterContext,
  code: string,
  options: CodeToTokensOptions,
): TokensResult {
  const tokenized = tokenize(highlighterContext, code, options)
  return { tokens: createTokens(tokenized), ...tokenized.root }
}
