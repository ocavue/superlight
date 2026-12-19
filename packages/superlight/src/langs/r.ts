import { parser } from 'lezer-grammars/r'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'r',
  displayName: 'R',
  parser,
}

export default lang
