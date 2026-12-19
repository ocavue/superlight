import { parser } from 'lezer-grammars/jsonnet'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'jsonnet',
  displayName: 'Jsonnet',
  parser,
}

export default lang
