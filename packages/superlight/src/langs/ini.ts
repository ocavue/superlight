import { parser } from 'lezer-grammars/ini'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'ini',
  displayName: 'INI',
  parser,
}

export default lang
