import { parser } from 'lezer-grammars/luau'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'luau',
  displayName: 'Luau',
  parser,
}

export default lang
