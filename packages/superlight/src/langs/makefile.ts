import { parser } from 'lezer-grammars/makefile'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'makefile',
  displayName: 'Makefile',
  aliases: ['make'],
  parser,
}

export default lang
