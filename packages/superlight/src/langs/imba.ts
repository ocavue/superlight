import { parser } from 'lezer-grammars/imba'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'imba',
  displayName: 'Imba',
  parser,
}

export default lang
