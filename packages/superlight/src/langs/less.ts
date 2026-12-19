import { parser } from 'lezer-grammars/less'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'less',
  displayName: 'Less',
  parser,
}

export default lang
