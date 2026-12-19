import { parser } from 'lezer-grammars/razor'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'razor',
  displayName: 'Razor',
  parser,
}

export default lang
