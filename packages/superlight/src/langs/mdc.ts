import { parser } from 'lezer-grammars/mdc'
import type { Language } from 'lezer-highlighter'

import { nestFencedCode } from '../markdown.ts'

const lang: Language = {
  name: 'mdc',
  displayName: 'MDC',
  parser,
  nest: (getParser) => nestFencedCode(parser, getParser),
}

export default lang
