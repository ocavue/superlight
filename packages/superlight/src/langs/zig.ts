import { parser } from 'lezer-grammars/zig'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'zig',
  displayName: 'Zig',
  parser,
}

export default lang
