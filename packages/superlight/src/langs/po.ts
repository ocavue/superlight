import { parser } from 'lezer-grammars/po'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'po',
  displayName: 'PO',
  aliases: ['pot', 'potx'],
  parser,
}

export default lang
