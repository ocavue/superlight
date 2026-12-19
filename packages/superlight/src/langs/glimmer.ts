import { parser } from 'lezer-grammars/glimmer'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'glimmer',
  displayName: 'Glimmer (GJS and GTS)',
  parser,
}

export default lang
