import { parser } from 'lezer-grammars/vhdl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'vhdl',
  displayName: 'VHDL',
  parser,
}

export default lang
