import { parser } from 'lezer-grammars/bibtex'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'bibtex',
  displayName: 'BibTeX',
  parser,
}

export default lang
