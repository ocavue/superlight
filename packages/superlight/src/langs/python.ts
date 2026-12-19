import { parser } from 'lezer-grammars/python'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'python',
  displayName: 'Python',
  aliases: ['py'],
  parser,
}

export default lang
