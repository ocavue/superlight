import { parser } from 'lezer-grammars/elm'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'elm',
  displayName: 'Elm',
  parser,
}

export default lang
