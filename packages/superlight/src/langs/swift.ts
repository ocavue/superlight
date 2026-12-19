import { parser } from 'lezer-grammars/swift'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'swift',
  displayName: 'Swift',
  parser,
}

export default lang
