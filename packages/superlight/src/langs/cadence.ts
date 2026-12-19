import { parser } from 'lezer-grammars/cadence'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'cadence',
  displayName: 'Cadence',
  aliases: ['cdc'],
  parser,
}

export default lang
