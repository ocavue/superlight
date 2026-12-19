import { parser } from 'lezer-grammars/hy'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'hy',
  displayName: 'Hy',
  parser,
}

export default lang
