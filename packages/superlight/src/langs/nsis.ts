import { parser } from 'lezer-grammars/nsis'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'nsis',
  displayName: 'NSIS',
  parser,
}

export default lang
