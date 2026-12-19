import { parser } from 'lezer-grammars/typespec'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'typespec',
  displayName: 'TypeSpec',
  aliases: ['tsp'],
  parser,
}

export default lang
