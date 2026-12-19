import { parser } from 'lezer-grammars/just'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'just',
  displayName: 'just',
  aliases: ['justfile'],
  parser,
}

export default lang
