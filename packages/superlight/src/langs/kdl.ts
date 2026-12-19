import { parser } from 'lezer-grammars/kdl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'kdl',
  displayName: 'KDL',
  parser,
}

export default lang
