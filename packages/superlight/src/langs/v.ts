import { parser } from 'lezer-grammars/v'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'v',
  displayName: 'V',
  parser,
}

export default lang
