import { parser } from 'lezer-grammars/rbs'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'rbs',
  displayName: 'RBS',
  aliases: ['ruby-signature'],
  parser,
}

export default lang
