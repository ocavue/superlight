import { parser } from 'lezer-grammars/qmldir'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'qmldir',
  displayName: 'qmldir',
  parser,
}

export default lang
