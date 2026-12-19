import { parser } from 'lezer-grammars/go'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'go',
  displayName: 'Go',
  parser,
}

export default lang
