import { parser } from 'lezer-grammars/java'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'java',
  displayName: 'Java',
  parser,
}

export default lang
