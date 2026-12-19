import { parser } from 'lezer-grammars/cairo'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'cairo',
  displayName: 'Cairo',
  parser,
}

export default lang
