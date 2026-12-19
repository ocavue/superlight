import { parser } from 'lezer-grammars/wit'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'wit',
  displayName: 'WIT',
  parser,
}

export default lang
