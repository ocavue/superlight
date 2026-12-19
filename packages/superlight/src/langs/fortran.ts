import { parser } from 'lezer-grammars/fortran'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'fortran',
  displayName: 'Fortran',
  aliases: ['fortran-free-form', 'f90', 'f95', 'f03', 'f08', 'f18'],
  parser,
}

export default lang
