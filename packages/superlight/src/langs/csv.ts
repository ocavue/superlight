import { parser } from 'lezer-grammars/csv'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'csv',
  displayName: 'CSV',
  parser,
}

export default lang
