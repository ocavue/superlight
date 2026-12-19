import { parser } from 'lezer-grammars/codeowners'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'codeowners',
  displayName: 'CODEOWNERS',
  parser,
}

export default lang
