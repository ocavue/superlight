import { parser } from 'lezer-grammars/vala'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'vala',
  displayName: 'Vala',
  parser,
}

export default lang
