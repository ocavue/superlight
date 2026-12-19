import { parser } from 'lezer-grammars/clarity'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'clarity',
  displayName: 'Clarity',
  parser,
}

export default lang
