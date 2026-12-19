import { parser } from 'lezer-grammars/asm'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'asm',
  displayName: 'Assembly',
  parser,
}

export default lang
