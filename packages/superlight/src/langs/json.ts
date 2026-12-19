import { parser } from 'lezer-grammars/json'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'json',
  displayName: 'JSON',
  parser,
}

export default lang
