import { parser } from 'lezer-grammars/qml'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'qml',
  displayName: 'QML',
  parser,
}

export default lang
