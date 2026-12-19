import { parser } from 'lezer-grammars/fluent'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'fluent',
  displayName: 'Fluent',
  aliases: ['ftl'],
  parser,
}

export default lang
