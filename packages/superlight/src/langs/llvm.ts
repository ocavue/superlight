import { parser } from 'lezer-grammars/llvm'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'llvm',
  displayName: 'LLVM IR',
  parser,
}

export default lang
