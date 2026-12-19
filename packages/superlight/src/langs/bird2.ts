import { parser } from 'lezer-grammars/bird2'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'bird2',
  displayName: 'BIRD 2',
  aliases: ['bird'],
  parser,
}

export default lang
