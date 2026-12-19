import { parser } from 'lezer-grammars/jsonl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'jsonl',
  displayName: 'JSON Lines',
  parser,
}

export default lang
