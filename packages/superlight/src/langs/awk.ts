import { parser } from 'lezer-grammars/awk'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'awk',
  displayName: 'AWK',
  parser,
}

export default lang
