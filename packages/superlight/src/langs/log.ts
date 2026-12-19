import { parser } from 'lezer-grammars/log'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'log',
  displayName: 'Log file',
  parser,
}

export default lang
