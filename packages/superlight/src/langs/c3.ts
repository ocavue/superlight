import { parser } from 'lezer-grammars/c3'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'c3',
  displayName: 'C3',
  parser,
}

export default lang
