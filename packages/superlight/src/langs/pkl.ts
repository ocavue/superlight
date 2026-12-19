import { parser } from 'lezer-grammars/pkl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'pkl',
  displayName: 'Pkl',
  parser,
}

export default lang
