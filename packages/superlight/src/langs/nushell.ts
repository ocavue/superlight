import { parser } from 'lezer-grammars/nushell'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'nushell',
  displayName: 'Nushell',
  aliases: ['nu'],
  parser,
}

export default lang
