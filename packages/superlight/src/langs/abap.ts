import { parser } from 'lezer-grammars/abap'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'abap',
  displayName: 'ABAP',
  parser,
}

export default lang
