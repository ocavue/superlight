import { parser } from 'lezer-grammars/fennel'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'fennel',
  displayName: 'Fennel',
  parser,
}

export default lang
