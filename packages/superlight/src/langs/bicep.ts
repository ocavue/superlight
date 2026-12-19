import { parser } from 'lezer-grammars/bicep'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'bicep',
  displayName: 'Bicep',
  parser,
}

export default lang
