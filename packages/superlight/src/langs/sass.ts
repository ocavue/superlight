import { parser } from 'lezer-grammars/sass'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'sass',
  displayName: 'Sass',
  parser,
}

export default lang
