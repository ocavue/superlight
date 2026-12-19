import { parser } from 'lezer-grammars/haskell'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'haskell',
  displayName: 'Haskell',
  aliases: ['hs'],
  parser,
}

export default lang
