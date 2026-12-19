import { parser } from 'lezer-grammars/prolog'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'prolog',
  displayName: 'Prolog',
  parser,
}

export default lang
