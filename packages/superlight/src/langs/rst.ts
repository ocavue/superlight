import { parser } from 'lezer-grammars/rst'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'rst',
  displayName: 'reStructuredText',
  parser,
}

export default lang
