import { parser } from 'lezer-grammars/tsv'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'tsv',
  displayName: 'TSV',
  parser,
}

export default lang
