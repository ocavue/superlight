import { parser } from 'lezer-grammars/sas'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'sas',
  displayName: 'SAS',
  parser,
}

export default lang
