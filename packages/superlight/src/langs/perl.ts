import { parser } from 'lezer-grammars/perl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'perl',
  displayName: 'Perl',
  parser,
}

export default lang
