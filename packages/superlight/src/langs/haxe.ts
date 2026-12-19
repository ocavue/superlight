import { parser } from 'lezer-grammars/haxe'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'haxe',
  displayName: 'Haxe',
  parser,
}

export default lang
