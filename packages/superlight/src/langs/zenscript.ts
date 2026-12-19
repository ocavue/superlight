import { parser } from 'lezer-grammars/zenscript'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'zenscript',
  displayName: 'ZenScript',
  parser,
}

export default lang
