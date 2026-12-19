import { parser } from 'lezer-grammars/blade'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'blade',
  displayName: 'Blade',
  parser,
}

export default lang
