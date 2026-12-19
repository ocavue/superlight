import { parser } from 'lezer-grammars/chapel'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'chapel',
  displayName: 'Chapel',
  aliases: ['chpl'],
  parser,
}

export default lang
