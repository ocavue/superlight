import { parser } from 'lezer-grammars/smalltalk'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'smalltalk',
  displayName: 'Smalltalk',
  parser,
}

export default lang
