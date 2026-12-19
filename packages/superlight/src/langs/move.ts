import { parser } from 'lezer-grammars/move'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'move',
  displayName: 'Move',
  parser,
}

export default lang
