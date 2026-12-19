import { parser } from 'lezer-grammars/racket'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'racket',
  displayName: 'Racket',
  parser,
}

export default lang
