import { parser } from 'lezer-grammars/ada'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'ada',
  displayName: 'Ada',
  parser,
}

export default lang
