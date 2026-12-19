import { parser } from 'lezer-grammars/ron'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'ron',
  displayName: 'RON',
  parser,
}

export default lang
