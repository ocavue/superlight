import { parser } from 'lezer-grammars/mdx'
import type { Language } from 'lezer-highlighter'

import { nestFencedCode } from '../markdown.ts'

const lang: Language = {
  name: 'mdx',
  displayName: 'MDX',
  parser,
  nest: (getParser) => nestFencedCode(parser, getParser),
}

export default lang
