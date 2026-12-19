import { parser } from 'lezer-grammars/gn'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'gn',
  displayName: 'GN',
  parser,
}

export default lang
