import { parser } from 'lezer-grammars/lua'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'lua',
  displayName: 'Lua',
  parser,
}

export default lang
