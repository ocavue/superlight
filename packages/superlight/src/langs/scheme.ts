import { parser } from 'lezer-grammars/scheme'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'scheme',
  displayName: 'Scheme',
  parser,
}

export default lang
