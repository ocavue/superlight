import { parser } from 'lezer-grammars/cpp'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'cpp',
  displayName: 'C and C++',
  aliases: ['c++', 'c'],
  parser,
}

export default lang
