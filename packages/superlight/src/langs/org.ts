import { parser } from 'lezer-grammars/org'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'org',
  displayName: 'Org',
  parser,
}

export default lang
