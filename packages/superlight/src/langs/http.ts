import { parser } from 'lezer-grammars/http'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'http',
  displayName: 'HTTP message',
  parser,
}

export default lang
