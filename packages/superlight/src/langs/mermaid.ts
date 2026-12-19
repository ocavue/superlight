import { parser } from 'lezer-grammars/mermaid'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'mermaid',
  displayName: 'Mermaid',
  aliases: ['mmd'],
  parser,
}

export default lang
