import { parser } from 'lezer-grammars/jison'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'jison',
  displayName: 'Jison',
  parser,
}

export default lang
