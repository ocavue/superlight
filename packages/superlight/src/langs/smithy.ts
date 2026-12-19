import { parser } from 'lezer-grammars/smithy'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'smithy',
  displayName: 'Smithy',
  parser,
}

export default lang
