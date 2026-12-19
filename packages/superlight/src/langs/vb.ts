import { parser } from 'lezer-grammars/vb'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'vb',
  displayName: 'Visual Basic',
  parser,
}

export default lang
