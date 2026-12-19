import { parser } from 'lezer-grammars/gnuplot'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'gnuplot',
  displayName: 'Gnuplot',
  parser,
}

export default lang
