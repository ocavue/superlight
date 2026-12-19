import { parser } from 'lezer-grammars/odin'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'odin',
  displayName: 'Odin',
  parser,
}

export default lang
