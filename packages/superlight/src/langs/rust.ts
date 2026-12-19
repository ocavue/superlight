import { parser } from 'lezer-grammars/rust'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'rust',
  displayName: 'Rust',
  aliases: ['rs'],
  parser,
}

export default lang
