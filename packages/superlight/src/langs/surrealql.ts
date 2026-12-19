import { parser } from 'lezer-grammars/surrealql'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'surrealql',
  displayName: 'SurrealQL',
  aliases: ['surql'],
  parser,
}

export default lang
