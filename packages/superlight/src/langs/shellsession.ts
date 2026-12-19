import { parser } from 'lezer-grammars/shellsession'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'shellsession',
  displayName: 'Shell session',
  aliases: ['console'],
  parser,
}

export default lang
