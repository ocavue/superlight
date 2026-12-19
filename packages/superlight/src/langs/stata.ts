import { parser } from 'lezer-grammars/stata'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'stata',
  displayName: 'Stata',
  parser,
}

export default lang
