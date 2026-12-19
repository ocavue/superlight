import { parser } from 'lezer-grammars/markdown'
import type { Language } from 'lezer-highlighter'

import { nestFencedCode } from '../markdown.ts'

const lang: Language = {
  name: 'markdown',
  displayName: 'Markdown',
  aliases: ['md'],
  parser,
  nest: (getParser) => nestFencedCode(parser, getParser),
}

export default lang
