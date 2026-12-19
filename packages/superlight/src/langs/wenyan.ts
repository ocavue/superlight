import { parser } from 'lezer-grammars/wenyan'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'wenyan',
  displayName: 'Wenyan',
  aliases: ['文言'],
  parser,
}

export default lang
