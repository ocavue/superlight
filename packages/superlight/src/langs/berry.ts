import { parser } from 'lezer-grammars/berry'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'berry',
  displayName: 'Berry',
  aliases: ['be'],
  parser,
}

export default lang
