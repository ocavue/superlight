import { parser } from 'lezer-grammars/marko'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'marko',
  displayName: 'Marko',
  parser,
}

export default lang
