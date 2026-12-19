import { parser } from 'lezer-grammars/jsonc'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'jsonc',
  displayName: 'JSONC',
  parser,
}

export default lang
