import { parser } from 'lezer-grammars/scss'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'scss',
  displayName: 'SCSS',
  parser,
}

export default lang
