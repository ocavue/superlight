import { parser } from 'lezer-grammars/postcss'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'postcss',
  displayName: 'PostCSS',
  parser,
}

export default lang
