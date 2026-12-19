import type { Element } from 'hast'

import type { MaybeGetter, Theme } from './types.ts'

export class HighlighterError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'HighlighterError'
  }
}

// The values of https://github.com/shikijs/vscode-textmate/blob/v10.1.0/src/theme.ts#L326-L333
export const FontStyle = {
  None: 0,
  Italic: 1,
  Bold: 2,
  Underline: 4,
  Strikethrough: 8,
} as const

export const NONE_THEME: Theme = {
  name: 'none',
  displayName: 'None',
  type: 'dark',
  fg: '',
  bg: '',
  rules: [],
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/primitive/src/utils/general.ts#L30-L41
const PLAIN_LANGS = new Set(['text', 'plaintext', 'txt', 'plain'])

export function isSpecialLang(lang: string | undefined): boolean {
  return !lang || PLAIN_LANGS.has(lang)
}

export async function resolveInput<T>(input: MaybeGetter<T>): Promise<T> {
  const value = await (typeof input === 'function' ? (input as () => unknown)() : input)
  return ((value as { default?: T }).default ?? value) as T
}

// Follows https://github.com/shikijs/shiki/blob/v4.6.1/packages/primitive/src/utils/strings.ts#L17-L57
/**
 * Returns the text and the start of each line. The text leaves out the line
 * break.
 */
export function splitLines(code: string): [text: string, start: number][] {
  const lines: [string, number][] = []
  let start = 0
  while (true) {
    const newline = code.indexOf('\n', start)
    if (newline === -1) {
      lines.push([code.slice(start), start])
      return lines
    }
    const end = newline > start && code[newline - 1] === '\r' ? newline - 1 : newline
    lines.push([code.slice(start, end), start])
    start = newline + 1
  }
}

const WHITESPACE = /\s+/

// Copied from https://github.com/shikijs/shiki/blob/v4.6.1/packages/core/src/utils/hast.ts#L10-L28
export function addClassToHast(node: Element, className: string | string[]): Element {
  if (!className) {
    return node
  }
  node.properties ||= {}
  node.properties.class ||= []
  if (typeof node.properties.class === 'string') {
    node.properties.class = node.properties.class.split(WHITESPACE)
  }
  if (!Array.isArray(node.properties.class)) {
    node.properties.class = []
  }
  const targets = Array.isArray(className) ? className : className.split(WHITESPACE)
  for (const target of targets) {
    if (target && !node.properties.class.includes(target)) {
      node.properties.class.push(target)
    }
  }
  return node
}
