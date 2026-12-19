import { parser } from 'lezer-grammars/ruby'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'ruby',
  displayName: 'Ruby',
  aliases: ['rb'],
  parser,
}

export default lang
