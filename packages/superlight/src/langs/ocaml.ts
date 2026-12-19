import { parser } from 'lezer-grammars/ocaml'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'ocaml',
  displayName: 'OCaml',
  parser,
}

export default lang
