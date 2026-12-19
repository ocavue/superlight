import { parser } from 'lezer-grammars/turtle'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'turtle',
  displayName: 'Turtle',
  parser,
}

export default lang
