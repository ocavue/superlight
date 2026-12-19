import { parser } from 'lezer-grammars/narrat'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'narrat',
  displayName: 'Narrat',
  aliases: ['nar'],
  parser,
}

export default lang
