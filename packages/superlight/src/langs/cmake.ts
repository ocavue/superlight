import { parser } from 'lezer-grammars/cmake'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'cmake',
  displayName: 'CMake',
  parser,
}

export default lang
