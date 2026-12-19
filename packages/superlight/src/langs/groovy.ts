import { parser } from 'lezer-grammars/groovy'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'groovy',
  displayName: 'Groovy',
  parser,
}

export default lang
