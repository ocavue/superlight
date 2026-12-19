import { parser } from 'lezer-grammars/common-lisp'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'common-lisp',
  displayName: 'Common Lisp',
  aliases: ['lisp'],
  parser,
}

export default lang
