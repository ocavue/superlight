import type { Element, ElementContent, Root } from 'hast'

import { codeToTokens, getStyleObject, type HighlighterContext } from './tokens.ts'
import type {
  CodeToHastOptions,
  ThemedToken,
  TokensResult,
  Transformer,
  TransformerContext,
  TransformerContextCommon,
  TransformerContextSource,
} from './types.ts'
import { addClassToHast, FontStyle } from './utils.ts'

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/highlight/_get-transformers.ts#L9-L20
export function sortTransformers(transformers: Transformer[] = []): Transformer[] {
  return [
    ...transformers.filter((transformer) => transformer.enforce === 'pre'),
    ...transformers.filter((transformer) => !transformer.enforce),
    ...transformers.filter((transformer) => transformer.enforce === 'post'),
  ]
}

export function createTransformerContext(
  highlighterContext: HighlighterContext,
  options: CodeToHastOptions,
): TransformerContextCommon {
  return {
    meta: {},
    options,
    codeToHast: (code, options) => codeToHast(highlighterContext, code, options),
    codeToTokens: (code, options) => codeToTokens(highlighterContext, code, options),
  }
}

export function getTokenStyle(
  token: Pick<ThemedToken, 'color' | 'fontStyle' | 'htmlStyle'>,
): string {
  const style = token.htmlStyle ?? getStyleObject(token)
  let css = ''
  for (const key in style) {
    css += `${css && ';'}${key}:${style[key]}`
  }
  return css
}

export const WHITESPACE_ONLY: RegExp = /^\s+$/
const LINE_DECORATION = FontStyle.Underline | FontStyle.Strikethrough

export function hasLineDecoration(token: Pick<ThemedToken, 'fontStyle'>): boolean {
  return ((token.fontStyle ?? 0) & LINE_DECORATION) !== 0
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/highlight/_internal.ts#L76-L134
/**
 * Merges every whitespace token into the next token of the line, except into
 * a token with an underline or a strikethrough.
 */
function mergeWhitespaceTokens(tokens: ThemedToken[][]): ThemedToken[][] {
  return tokens.map((line) => {
    const merged: ThemedToken[] = []
    let whitespace: ThemedToken | undefined
    for (const [index, token] of line.entries()) {
      const hasLine = hasLineDecoration(token)
      if (!hasLine && index + 1 < line.length && WHITESPACE_ONLY.test(token.content)) {
        whitespace = {
          content: (whitespace?.content ?? '') + token.content,
          offset: whitespace?.offset ?? token.offset,
        }
      } else if (!whitespace) {
        merged.push(token)
      } else if (hasLine) {
        merged.push(whitespace, token)
        whitespace = undefined
      } else {
        merged.push({
          ...token,
          offset: whitespace.offset,
          content: whitespace.content + token.content,
        })
        whitespace = undefined
      }
    }
    return merged
  })
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/highlight/code-to-hast.ts#L134-L158
/**
 * Returns the attributes of the root `<pre>` element.
 */
export function getRootProperties(
  highlighterContext: HighlighterContext,
  result: Omit<TokensResult, 'tokens'>,
  options: CodeToHastOptions,
): Record<string, string> {
  const { meta = {}, rootClass = highlighterContext.rootClass } = options
  const rootStyle = result.rootStyle
  const marker = 'themes' in options ? ` ${rootClass}-themes` : ''
  const properties: Record<string, string> = {
    class: `${rootClass}${marker} ${result.themeName ?? ''}`,
  }
  if (rootStyle !== false) {
    properties.style = rootStyle ?? `background-color:${result.bg};color:${result.fg}`
  }
  properties.tabindex = '0'
  for (const [key, value] of Object.entries(meta)) {
    if (!key.startsWith('_')) {
      properties[key] = value as string
    }
  }
  return properties
}

function createElement(
  tagName: string,
  properties: Element['properties'],
  children: ElementContent[] = [],
): Element {
  return { type: 'element', tagName, properties, children }
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/highlight/code-to-hast.ts#L28-L375
export function codeToHast(
  highlighterContext: HighlighterContext,
  code: string,
  options: CodeToHastOptions,
  commonContext: TransformerContextCommon = createTransformerContext(highlighterContext, options),
): Root {
  const transformers = sortTransformers(options.transformers)
  for (const transformer of transformers) {
    code = transformer.preprocess?.call(commonContext, code, options) || code
  }

  const result = codeToTokens(highlighterContext, code, options)
  let tokens = mergeWhitespaceTokens(result.tokens)
  const sourceContext: TransformerContextSource = { ...commonContext, source: code }
  for (const transformer of transformers) {
    tokens = transformer.tokens?.call(sourceContext, tokens) || tokens
  }

  const structure = options.structure ?? 'classic'
  const root: Root = { type: 'root', children: [] }
  const lines: Element[] = []
  let pre = createElement('pre', getRootProperties(highlighterContext, result, options))
  let codeElement = createElement('code', {})
  const context: TransformerContext = {
    ...sourceContext,
    tokens,
    root,
    lines,
    structure,
    addClassToHast,
    get pre() {
      return pre
    },
    get code() {
      return codeElement
    },
  }

  for (const [index, line] of tokens.entries()) {
    let lineElement = createElement('span', { class: 'line' })
    let col = 0
    for (const token of line) {
      const style = getTokenStyle(token)
      let span = createElement('span', style ? { style } : {}, [
        { type: 'text', value: token.content },
      ])
      for (const transformer of transformers) {
        span = transformer.span?.call(context, span, index + 1, col, lineElement, token) || span
      }
      lineElement.children.push(span)
      col += token.content.length
    }
    if (structure === 'inline') {
      root.children.push(...(index > 0 ? [createElement('br', {})] : []), ...lineElement.children)
    } else {
      for (const transformer of transformers) {
        lineElement = transformer.line?.call(context, lineElement, index + 1) || lineElement
      }
      if (index > 0) {
        codeElement.children.push({ type: 'text', value: '\n' })
      }
      codeElement.children.push(lineElement)
    }
    lines.push(lineElement)
  }

  if (structure === 'classic') {
    for (const transformer of transformers) {
      codeElement = transformer.code?.call(context, codeElement) || codeElement
    }
    pre.children.push(codeElement)
    for (const transformer of transformers) {
      pre = transformer.pre?.call(context, pre) || pre
    }
    root.children.push(pre)
  }

  let transformed = root
  for (const transformer of transformers) {
    transformed = transformer.root?.call(context, transformed) || transformed
  }
  return transformed
}
