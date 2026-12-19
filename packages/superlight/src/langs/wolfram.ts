import { parser } from 'lezer-grammars/wolfram'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'wolfram',
  displayName: 'Wolfram Language',
  aliases: ['wl'],
  parser,
}

export default lang
