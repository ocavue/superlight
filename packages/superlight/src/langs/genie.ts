import { parser } from 'lezer-grammars/genie'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'genie',
  displayName: 'Genie',
  parser,
}

export default lang
