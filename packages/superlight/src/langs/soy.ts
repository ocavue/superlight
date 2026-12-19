import { parser } from 'lezer-grammars/soy'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'soy',
  displayName: 'Soy',
  aliases: ['closure-templates'],
  parser,
}

export default lang
