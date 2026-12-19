import { parser } from 'lezer-grammars/codeql'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'codeql',
  displayName: 'CodeQL',
  aliases: ['ql'],
  parser,
}

export default lang
