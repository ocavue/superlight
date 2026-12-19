import { parser } from 'lezer-grammars/dax'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'dax',
  displayName: 'DAX',
  parser,
}

export default lang
