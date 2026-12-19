import { parser } from 'lezer-grammars/coq'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'coq',
  displayName: 'Coq',
  parser,
}

export default lang
