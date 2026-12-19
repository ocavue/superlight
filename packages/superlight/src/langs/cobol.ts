import { parser } from 'lezer-grammars/cobol'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'cobol',
  displayName: 'COBOL',
  parser,
}

export default lang
