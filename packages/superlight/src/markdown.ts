import type { Parser } from '@lezer/common'
import { parseCode, type MarkdownParser } from '@lezer/markdown'

const INFO_LANG = /^[^\s{]+/

/**
 * Returns a Markdown parser that parses the fenced code blocks of the loaded
 * languages.
 */
export function nestFencedCode(
  parser: MarkdownParser,
  getParser: (lang: string) => Parser | undefined,
): Parser {
  const codeParser = (info: string) => {
    const lang = INFO_LANG.exec(info)?.[0].toLowerCase()
    return (lang && getParser(lang)) || null
  }
  return parser.configure(parseCode({ codeParser }))
}
