import { parser } from 'lezer-grammars/purescript'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'purescript',
  displayName: 'PureScript',
  parser,
}

export default lang
