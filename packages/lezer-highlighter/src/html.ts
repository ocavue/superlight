import { DefaultMap } from '@ocavue/utils'
import { toHtml } from 'hast-util-to-html'

import {
  codeToHast,
  createTransformerContext,
  getRootProperties,
  getTokenStyle,
  hasLineDecoration,
  sortTransformers,
  WHITESPACE_ONLY,
} from './hast.ts'
import { tokenize, type HighlighterContext } from './tokens.ts'
import type { CodeToHastOptions } from './types.ts'

const TEXT_ESCAPES: Record<string, string> = { '&': '&#x26;', '<': '&#x3C;' }
const ATTR_ESCAPES: Record<string, string> = {
  '\0': '&#x0;',
  '"': '&#x22;',
  '&': '&#x26;',
  "'": '&#x27;',
  '`': '&#x60;',
}

// Follows https://github.com/syntax-tree/hast-util-to-html/blob/9.0.7/lib/handle/text.js#L10
/**
 * Escapes the same characters as `hast-util-to-html`.
 */
function escapeText(text: string): string {
  return text.replaceAll(/[&<]/g, (char) => TEXT_ESCAPES[char])
}

// Follows https://github.com/syntax-tree/hast-util-to-html/blob/9.0.7/lib/handle/element.js#L40-L43
/**
 * Escapes the same characters as `hast-util-to-html`.
 */
function escapeAttr(value: string): string {
  return value.replaceAll(/[\0"&'`]/g, (char) => ATTR_ESCAPES[char])
}

interface Span {
  open: string
  hasLine: boolean
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/highlight/code-to-html.ts#L250-L310
/**
 * Returns the HTML that `toHtml(codeToHast(code, options))` returns, for
 * options without transformers and without `meta`.
 */
function renderHtml(
  highlighterContext: HighlighterContext,
  code: string,
  options: CodeToHastOptions,
): string {
  const { lines, getProps, root } = tokenize(highlighterContext, code, options)
  const isInline = options.structure === 'inline'
  const spans = new DefaultMap<string, Span>((classes) => {
    const props = getProps(classes)
    const style = getTokenStyle(props)
    return {
      open: style ? `<span style="${escapeAttr(style)}">` : '<span>',
      hasLine: hasLineDecoration(props),
    }
  })

  let html = ''
  if (!isInline) {
    html += '<pre'
    for (const [name, value] of Object.entries(
      getRootProperties(highlighterContext, root, options),
    )) {
      html += ` ${name}="${escapeAttr(value)}"`
    }
    html += '><code>'
  }
  for (const [index, line] of lines.entries()) {
    if (index > 0) {
      html += isInline ? '<br>' : '\n'
    }
    if (!isInline) {
      html += '<span class="line">'
    }
    let whitespace = ''
    for (const [tokenIndex, token] of line.entries()) {
      const span = spans.get(token.classes)
      if (!span.hasLine && tokenIndex + 1 < line.length && WHITESPACE_ONLY.test(token.content)) {
        whitespace += token.content
        continue
      }
      if (whitespace && span.hasLine) {
        html += `<span>${escapeText(whitespace)}</span>`
        whitespace = ''
      }
      html += `${span.open}${escapeText(whitespace + token.content)}</span>`
      whitespace = ''
    }
    if (!isInline) {
      html += '</span>'
    }
  }
  if (!isInline) {
    html += '</code></pre>'
  }
  return html
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/highlight/code-to-html.ts#L315-L375
export function codeToHtml(
  highlighterContext: HighlighterContext,
  code: string,
  options: CodeToHastOptions,
): string {
  if (!options.transformers?.length && !options.meta) {
    return renderHtml(highlighterContext, code, options)
  }
  const context = createTransformerContext(highlighterContext, options)
  let html = toHtml(codeToHast(highlighterContext, code, options, context))
  for (const transformer of sortTransformers(options.transformers)) {
    html = transformer.postprocess?.call(context, html, options) || html
  }
  return html
}
