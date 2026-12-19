import { parser } from 'lezer-grammars/ara'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'ara',
  displayName: 'Ara',
  parser,
}

export default lang
