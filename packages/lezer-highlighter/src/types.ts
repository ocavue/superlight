import type { Parser, Tree } from '@lezer/common'
import type { Tag } from '@lezer/highlight'
import type { Element, Root } from 'hast'

type Awaitable<T> = T | Promise<T>
type MaybeModule<T> = T | { default: T }

/**
 * A value, a promise of it, a module that has it as the default export, or a
 * function that returns one of these.
 */
export type MaybeGetter<T> = Awaitable<MaybeModule<T>> | (() => Awaitable<MaybeModule<T>>)

interface Nothing {}

/**
 * Any string. Editors suggest the names in `T`.
 */
export type StringLiteralUnion<T extends string> = T | (string & Nothing)

export interface Language {
  /**
   * The name that the `lang` option uses.
   */
  name: string
  /**
   * The name to show to a person.
   */
  displayName?: string | undefined
  /**
   * Other names that the `lang` option accepts.
   */
  aliases?: readonly string[] | undefined
  /**
   * The Lezer parser of the language.
   */
  parser: Parser
  /**
   * Returns a parser that also parses the code of other languages inside this
   * language. `getParser` returns the parser of a loaded language.
   */
  nest?: ((getParser: (lang: string) => Parser | undefined) => Parser) | undefined
}

export type LanguageInput = MaybeGetter<Language | Language[]>

export interface ThemeRule {
  /**
   * The highlighting tags that the rule applies to.
   */
  tag: Tag | readonly Tag[]
  /**
   * The text color, as a CSS color.
   */
  color?: string | undefined
  /**
   * Set to `'italic'` for italic text.
   */
  fontStyle?: 'italic' | undefined
  /**
   * Set to `'bold'` for bold text.
   */
  fontWeight?: 'bold' | undefined
  /**
   * Set to `'underline'` or `'line-through'` to draw a line.
   */
  textDecoration?: 'underline' | 'line-through' | undefined
}

export interface Theme {
  /**
   * The name that the `theme` option uses.
   */
  name: string
  /**
   * The name to show to a person.
   */
  displayName?: string | undefined
  /**
   * Whether the background is light or dark.
   */
  type: 'light' | 'dark'
  /**
   * The default text color.
   */
  fg: string
  /**
   * The background color.
   */
  bg: string
  /**
   * The rules that give styles to highlighting tags. A later rule wins over an earlier rule.
   */
  rules: readonly ThemeRule[]
}

export type ThemeInput = MaybeGetter<Theme>

export interface BundledLanguageInfo {
  /**
   * The name of the language.
   */
  id: string
  /**
   * The name to show to a person.
   */
  name: string
  /**
   * Other names of the language.
   */
  aliases?: string[] | undefined
  /**
   * Loads the language.
   */
  import: () => Promise<{ default: Language }>
}

export interface BundledThemeInfo {
  /**
   * The name of the theme.
   */
  id: string
  /**
   * The name to show to a person.
   */
  displayName: string
  /**
   * Whether the background is light or dark.
   */
  type: 'light' | 'dark'
  /**
   * Loads the theme.
   */
  import: () => Promise<{ default: Theme }>
}

export interface TokenStyle {
  /**
   * The text color, as a CSS color.
   */
  color?: string | undefined
  /**
   * A bit set of `FontStyle` values.
   */
  fontStyle?: number | undefined
}

export interface ThemedToken extends TokenStyle {
  /**
   * The text of the token.
   */
  content: string
  /**
   * The start of the token in the input code.
   */
  offset: number
  /**
   * The inline style of the token. It replaces `color` and `fontStyle`.
   */
  htmlStyle?: Record<string, string> | undefined
}

export interface TokensResult {
  /**
   * The tokens of each line.
   */
  tokens: ThemedToken[][]
  /**
   * The default text color. With more than one theme, it is a CSS value that also holds the CSS variables of the other themes.
   */
  fg?: string | undefined
  /**
   * The background color. With more than one theme, it is a CSS value that also holds the CSS variables of the other themes.
   */
  bg?: string | undefined
  /**
   * The theme name. With more than one theme, it holds each theme name. It becomes a class of the root element.
   */
  themeName?: string | undefined
  /**
   * The style of the root `<pre>` element. It replaces `fg` and `bg`.
   */
  rootStyle?: string | false | undefined
}

export interface ParseOptions<L extends string = string> {
  /**
   * The name or an alias of a loaded language.
   *
   * @default 'text'
   */
  lang?: StringLiteralUnion<L> | undefined
  /**
   * Code that comes before the input code. The parser reads it. The output
   * leaves it out.
   */
  grammarContextCode?: string | undefined
  /**
   * A tree of `grammarContextCode` plus the input code. The highlighter uses
   * it and does not run the parser of `lang`.
   */
  tree?: Tree | undefined
}

export interface SingleThemeOptions<T extends string = string> {
  /**
   * The theme: a name of a loaded theme, a theme object, or `'none'` for no colors.
   */
  theme: Theme | StringLiteralUnion<T>
}

export interface MultipleThemesOptions<T extends string = string> {
  /**
   * A map from a color name to a theme.
   */
  themes: Partial<Record<string, Theme | StringLiteralUnion<T>>>
  /**
   * The theme that sets the inline `color`. The other themes set CSS
   * variables. `false` sets CSS variables only. `'light-dark()'` sets the
   * color to `light-dark(light, dark)`.
   *
   * @default 'light'
   */
  defaultColor?: StringLiteralUnion<'light' | 'dark' | 'light-dark()'> | false | undefined
  /**
   * @default '--lz-'
   */
  cssVariablePrefix?: string | undefined
}

export type ThemeOptions<T extends string = string> =
  | SingleThemeOptions<T>
  | MultipleThemesOptions<T>

export type CodeToTokensBaseOptions<
  L extends string = string,
  T extends string = string,
> = ParseOptions<L> & Partial<SingleThemeOptions<T>>

export type CodeToTokensOptions<
  L extends string = string,
  T extends string = string,
> = ParseOptions<L> & ThemeOptions<T>

export interface RenderOptions {
  /**
   * Transformers that change the tokens or the HTML tree.
   */
  transformers?: Transformer[] | undefined
  /**
   * The keys become attributes of the root `<pre>` element, except the keys
   * that start with `_`.
   */
  meta?: Record<string, unknown> | undefined
  /**
   * The class of the root `<pre>` element. With more than one theme, the root
   * also gets the class `<rootClass>-themes`.
   *
   * @default 'lz'
   */
  rootClass?: string | undefined
  /**
   * `inline` renders the tokens without `<pre>` and `<code>`, with `<br>`
   * between lines.
   *
   * @default 'classic'
   */
  structure?: 'classic' | 'inline' | undefined
}

export type CodeToHastOptions<
  L extends string = string,
  T extends string = string,
> = CodeToTokensOptions<L, T> & RenderOptions

/**
 * The options as a transformer reads them. The theme types are loose, so a
 * transformer that is written for Shiki is assignable to `Transformer`.
 */
export type TransformerOptions = ParseOptions &
  Omit<RenderOptions, 'transformers'> &
  Omit<MultipleThemesOptions, 'themes'> & {
    theme?: unknown
    themes?: Partial<Record<string, unknown>> | undefined
    mergeWhitespaces?: unknown
  }

/**
 * The options of the functions that a transformer calls on its context.
 */
export type TransformerCodeOptions = { lang: string } & ParseOptions &
  ThemeOptions &
  Omit<RenderOptions, 'transformers'>

export interface TransformerContextMeta {}

export interface TransformerContextCommon {
  /**
   * An object for the data that the hooks of a transformer share.
   */
  meta: TransformerContextMeta
  /**
   * The options of the current call.
   */
  options: TransformerOptions
  /**
   * Highlights other code with the same highlighter.
   */
  codeToHast(code: string, options: TransformerCodeOptions): Root
  /**
   * Highlights other code with the same highlighter.
   */
  codeToTokens(code: string, options: TransformerCodeOptions): TokensResult
}

export interface TransformerContextSource extends TransformerContextCommon {
  /**
   * The input code, after the `preprocess` hooks.
   */
  readonly source: string
}

export interface TransformerContext extends TransformerContextSource {
  /**
   * The tokens of each line, after the `tokens` hooks.
   */
  readonly tokens: ThemedToken[][]
  /**
   * The root of the HTML tree.
   */
  readonly root: Root
  /**
   * The `<pre>` element.
   */
  readonly pre: Element
  /**
   * The `<code>` element.
   */
  readonly code: Element
  /**
   * The line elements that exist at this time.
   */
  readonly lines: Element[]
  /**
   * The `structure` option of the current call.
   */
  readonly structure: RenderOptions['structure']
  /**
   * Adds one or more classes to an element.
   */
  addClassToHast(hast: Element, className: string | string[]): Element
}

export interface Transformer {
  /**
   * A name for the transformer, for debugging.
   */
  name?: string | undefined
  /**
   * The order is: `pre` transformers, normal transformers, `post`
   * transformers.
   */
  enforce?: 'pre' | 'post' | undefined
  /**
   * Changes the input code before the highlighter reads it.
   */
  preprocess?(
    this: TransformerContextCommon,
    code: string,
    options: TransformerOptions,
  ): string | void
  /**
   * Changes the tokens before the HTML tree is made.
   */
  tokens?(this: TransformerContextSource, tokens: ThemedToken[][]): ThemedToken[][] | void
  /**
   * Changes the `<span>` element of a token. `line` and `col` start at 1 and 0.
   */
  span?(
    this: TransformerContext,
    hast: Element,
    line: number,
    col: number,
    lineElement: Element,
    token: ThemedToken,
  ): Element | void
  /**
   * Runs in the `classic` structure only.
   *
   * @param line The line number. The first line is 1.
   */
  line?(this: TransformerContext, hast: Element, line: number): Element | void
  /**
   * Runs in the `classic` structure only.
   */
  code?(this: TransformerContext, hast: Element): Element | void
  /**
   * Runs in the `classic` structure only.
   */
  pre?(this: TransformerContext, hast: Element): Element | void
  /**
   * Changes the root of the HTML tree.
   */
  root?(this: TransformerContext, hast: Root): Root | void
  /**
   * Runs in `codeToHtml` only.
   */
  postprocess?(
    this: TransformerContextCommon,
    html: string,
    options: TransformerOptions,
  ): string | void
}

export interface HighlighterDefaults {
  /**
   * The default of the `rootClass` option of every call.
   *
   * @default 'lz'
   */
  rootClass?: string | undefined
  /**
   * The default of the `cssVariablePrefix` option of every call.
   *
   * @default '--lz-'
   */
  cssVariablePrefix?: string | undefined
}

export interface HighlighterCoreOptions extends HighlighterDefaults {
  /**
   * The languages to load.
   */
  langs?: LanguageInput[] | undefined
  /**
   * The themes to load.
   */
  themes?: ThemeInput[] | undefined
  /**
   * @example { 'my-lang': 'javascript' }
   */
  langAlias?: Record<string, string> | undefined
}

export interface HighlighterCoreSyncOptions extends HighlighterDefaults {
  /**
   * The languages to load.
   */
  langs?: (Language | Language[])[] | undefined
  /**
   * The themes to load.
   */
  themes?: Theme[] | undefined
  /**
   * More names for languages. The key is the new name, the value is a loaded language.
   */
  langAlias?: Record<string, string> | undefined
}

export interface HighlighterOptions<
  L extends string = string,
  T extends string = string,
> extends HighlighterDefaults {
  /**
   * The languages to load: names of bundled languages, or language objects.
   */
  langs: (LanguageInput | StringLiteralUnion<L>)[]
  /**
   * The themes to load: names of bundled themes, or theme objects.
   */
  themes: (ThemeInput | StringLiteralUnion<T>)[]
  /**
   * More names for languages. The key is the new name, the value is a loaded language.
   */
  langAlias?: Record<string, string> | undefined
}

export interface HighlighterGeneric<L extends string, T extends string> {
  /**
   * Returns the highlighted code as an HTML string.
   */
  codeToHtml: (code: string, options: CodeToHastOptions<L, T>) => string
  /**
   * Returns the highlighted code as a HAST tree.
   */
  codeToHast: (code: string, options: CodeToHastOptions<L, T>) => Root
  /**
   * Returns the tokens of each line, and the colors of the root element.
   */
  codeToTokens: (code: string, options: CodeToTokensOptions<L, T>) => TokensResult
  /**
   * Returns the tokens of each line for one theme.
   */
  codeToTokensBase: (code: string, options?: CodeToTokensBaseOptions<L, T>) => ThemedToken[][]
  /**
   * Loads languages.
   */
  loadLanguage: (...langs: (LanguageInput | L)[]) => Promise<void>
  /**
   * Loads themes.
   */
  loadTheme: (...themes: (ThemeInput | T)[]) => Promise<void>
  /**
   * Returns a loaded theme. A theme object is loaded first.
   */
  getTheme: (name: string | Theme) => Theme
  /**
   * Returns the names and aliases of the loaded languages.
   */
  getLoadedLanguages: () => string[]
  /**
   * Returns the names of the loaded themes.
   */
  getLoadedThemes: () => string[]
  /**
   * Releases the loaded languages and themes. The highlighter cannot be used after this.
   */
  dispose: () => void
}

export type HighlighterCore = HighlighterGeneric<never, never>
