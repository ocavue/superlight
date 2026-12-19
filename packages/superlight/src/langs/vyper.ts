import { parser } from 'lezer-grammars/vyper'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'vyper',
  displayName: 'Vyper',
  aliases: ['vy'],
  parser,
}

export default lang
