import { parser } from 'lezer-grammars/nginx'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'nginx',
  displayName: 'nginx',
  parser,
}

export default lang
