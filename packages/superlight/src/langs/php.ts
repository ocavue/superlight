import { parser } from 'lezer-grammars/php'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'php',
  displayName: 'PHP',
  parser,
}

export default lang
