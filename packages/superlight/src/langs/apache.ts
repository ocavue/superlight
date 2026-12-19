import { parser } from 'lezer-grammars/apache'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'apache',
  displayName: 'Apache HTTP Server config',
  parser,
}

export default lang
