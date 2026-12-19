import { parser } from 'lezer-grammars/hack'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'hack',
  displayName: 'Hack',
  parser,
}

export default lang
