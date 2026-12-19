import { parser } from 'lezer-grammars/system-verilog'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'system-verilog',
  displayName: 'SystemVerilog',
  parser,
}

export default lang
