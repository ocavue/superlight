import { parser } from 'lezer-grammars/emacs-lisp'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'emacs-lisp',
  displayName: 'Emacs Lisp',
  aliases: ['elisp'],
  parser,
}

export default lang
