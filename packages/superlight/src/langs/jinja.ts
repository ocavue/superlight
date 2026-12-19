import { parser } from 'lezer-grammars/jinja'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'jinja',
  displayName: 'Jinja',
  parser,
}

export default lang
