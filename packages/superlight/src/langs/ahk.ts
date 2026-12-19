import { parser } from 'lezer-grammars/ahk'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'ahk',
  displayName: 'AutoHotkey',
  aliases: ['ahk1'],
  parser,
}

export default lang
