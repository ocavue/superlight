import { parser } from 'lezer-grammars/mojo'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'mojo',
  displayName: 'Mojo',
  parser,
}

export default lang
