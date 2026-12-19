import { parser } from 'lezer-grammars/git-commit'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'git-commit',
  displayName: 'Git commit message',
  parser,
}

export default lang
