import { parser } from 'lezer-grammars/hxml'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'hxml',
  displayName: 'HXML',
  parser,
}

export default lang
