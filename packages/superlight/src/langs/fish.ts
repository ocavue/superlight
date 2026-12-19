import { parser } from 'lezer-grammars/fish'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'fish',
  displayName: 'fish',
  parser,
}

export default lang
