import { parser } from 'lezer-grammars/regex'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'regex',
  displayName: 'Regular expression',
  aliases: ['regexp'],
  parser,
}

export default lang
