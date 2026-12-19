import { parser } from 'lezer-grammars/matlab'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'matlab',
  displayName: 'MATLAB',
  parser,
}

export default lang
