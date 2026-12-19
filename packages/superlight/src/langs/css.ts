import { parser } from 'lezer-grammars/css'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'css',
  displayName: 'CSS',
  parser,
}

export default lang
