import { parser } from 'lezer-grammars/tcl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'tcl',
  displayName: 'Tcl',
  parser,
}

export default lang
