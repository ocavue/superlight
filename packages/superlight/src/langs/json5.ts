import { parser } from 'lezer-grammars/json5'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'json5',
  displayName: 'JSON5',
  parser,
}

export default lang
