import { parser } from 'lezer-grammars/pascal'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'pascal',
  displayName: 'Pascal',
  parser,
}

export default lang
