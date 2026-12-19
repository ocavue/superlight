import { parser } from 'lezer-grammars/tsx'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'tsx',
  displayName: 'TSX',
  parser,
}

export default lang
