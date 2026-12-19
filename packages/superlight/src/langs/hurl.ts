import { parser } from 'lezer-grammars/hurl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'hurl',
  displayName: 'Hurl',
  parser,
}

export default lang
