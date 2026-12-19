import { parser } from 'lezer-grammars/dart'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'dart',
  displayName: 'Dart',
  parser,
}

export default lang
