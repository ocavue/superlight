import { parser } from 'lezer-grammars/diff'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'diff',
  displayName: 'Unified diff',
  parser,
}

export default lang
