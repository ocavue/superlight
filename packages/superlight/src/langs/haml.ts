import { parser } from 'lezer-grammars/haml'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'haml',
  displayName: 'Haml',
  parser,
}

export default lang
