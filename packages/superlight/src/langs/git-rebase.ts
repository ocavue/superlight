import { parser } from 'lezer-grammars/git-rebase'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'git-rebase',
  displayName: 'Git interactive rebase',
  parser,
}

export default lang
