import { parser } from 'lezer-grammars/polar'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'polar',
  displayName: 'Polar',
  parser,
}

export default lang
