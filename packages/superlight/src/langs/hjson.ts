import { parser } from 'lezer-grammars/hjson'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'hjson',
  displayName: 'Hjson',
  parser,
}

export default lang
