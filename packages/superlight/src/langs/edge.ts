import { parser } from 'lezer-grammars/edge'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'edge',
  displayName: 'Edge',
  parser,
}

export default lang
