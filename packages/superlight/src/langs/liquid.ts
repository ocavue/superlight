import { parser } from 'lezer-grammars/liquid'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'liquid',
  displayName: 'Liquid template',
  parser,
}

export default lang
