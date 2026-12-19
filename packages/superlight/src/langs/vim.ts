import { parser } from 'lezer-grammars/vim'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'vim',
  displayName: 'Vim script',
  aliases: ['viml', 'vimscript'],
  parser,
}

export default lang
