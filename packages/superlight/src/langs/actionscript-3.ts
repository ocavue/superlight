import { parser } from 'lezer-grammars/actionscript-3'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'actionscript-3',
  displayName: 'ActionScript 3',
  aliases: ['actionscript', 'as3'],
  parser,
}

export default lang
