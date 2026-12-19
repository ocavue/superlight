import { parser } from 'lezer-grammars/erb'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'erb',
  displayName: 'ERB',
  parser,
}

export default lang
