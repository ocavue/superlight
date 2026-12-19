import { parser } from 'lezer-grammars/pug'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'pug',
  displayName: 'Pug',
  aliases: ['jade'],
  parser,
}

export default lang
