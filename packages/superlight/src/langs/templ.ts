import { parser } from 'lezer-grammars/templ'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'templ',
  displayName: 'templ',
  parser,
}

export default lang
