import { parser } from 'lezer-grammars/nim'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'nim',
  displayName: 'Nim',
  parser,
}

export default lang
