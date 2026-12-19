import { parser } from 'lezer-grammars/javascript'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'javascript',
  displayName: 'JavaScript',
  aliases: ['js', 'cjs', 'mjs'],
  parser,
}

export default lang
