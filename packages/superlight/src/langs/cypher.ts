import { parser } from 'lezer-grammars/cypher'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'cypher',
  displayName: 'Cypher',
  aliases: ['cql'],
  parser,
}

export default lang
