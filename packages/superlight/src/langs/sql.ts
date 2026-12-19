import { parser } from 'lezer-grammars/sql'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'sql',
  displayName: 'SQL',
  parser,
}

export default lang
