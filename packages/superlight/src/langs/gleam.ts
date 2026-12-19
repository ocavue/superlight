import { parser } from 'lezer-grammars/gleam'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'gleam',
  displayName: 'Gleam',
  parser,
}

export default lang
