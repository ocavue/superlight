import { parser } from 'lezer-grammars/rel'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'rel',
  displayName: 'Rel',
  parser,
}

export default lang
