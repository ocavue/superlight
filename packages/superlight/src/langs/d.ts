import { parser } from 'lezer-grammars/d'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'd',
  displayName: 'D',
  parser,
}

export default lang
