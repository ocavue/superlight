import { parser } from 'lezer-grammars/stylus'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'stylus',
  displayName: 'Stylus',
  aliases: ['styl'],
  parser,
}

export default lang
