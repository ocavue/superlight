import { parser } from 'lezer-grammars/qss'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'qss',
  displayName: 'Qt Style Sheets',
  parser,
}

export default lang
