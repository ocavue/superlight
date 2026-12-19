import { parser } from 'lezer-grammars/jsx'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'jsx',
  displayName: 'JSX',
  parser,
}

export default lang
