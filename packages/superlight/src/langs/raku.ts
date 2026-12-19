import { parser } from 'lezer-grammars/raku'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'raku',
  displayName: 'Raku',
  aliases: ['perl6'],
  parser,
}

export default lang
