import { parser } from 'lezer-grammars/gherkin'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'gherkin',
  displayName: 'Gherkin',
  parser,
}

export default lang
