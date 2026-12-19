import { parser } from 'lezer-grammars/apex'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'apex',
  displayName: 'Apex',
  parser,
}

export default lang
