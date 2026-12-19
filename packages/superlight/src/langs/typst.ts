import { parser } from 'lezer-grammars/typst'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'typst',
  displayName: 'Typst',
  aliases: ['typ'],
  parser,
}

export default lang
