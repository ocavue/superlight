import { parser } from 'lezer-grammars/fsharp'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'fsharp',
  displayName: 'F#',
  aliases: ['f#', 'fs'],
  parser,
}

export default lang
