import { parser } from 'lezer-grammars/gitignore'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'gitignore',
  displayName: 'gitignore',
  parser,
}

export default lang
