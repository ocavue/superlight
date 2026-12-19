import { parser } from 'lezer-grammars/wast'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'wast',
  displayName: 'WebAssembly text format',
  aliases: ['wasm'],
  parser,
}

export default lang
