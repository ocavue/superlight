import { parser } from 'lezer-grammars/apl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'apl',
  displayName: 'APL',
  parser,
}

export default lang
