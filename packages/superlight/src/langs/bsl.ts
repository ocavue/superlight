import { parser } from 'lezer-grammars/bsl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'bsl',
  displayName: 'BSL',
  aliases: ['1c'],
  parser,
}

export default lang
