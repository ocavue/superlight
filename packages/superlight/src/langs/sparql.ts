import { parser } from 'lezer-grammars/sparql'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'sparql',
  displayName: 'SPARQL',
  parser,
}

export default lang
