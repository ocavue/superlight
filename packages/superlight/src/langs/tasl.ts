import { parser } from 'lezer-grammars/tasl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'tasl',
  displayName: 'tasl',
  parser,
}

export default lang
