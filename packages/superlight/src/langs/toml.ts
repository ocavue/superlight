import { parser } from 'lezer-grammars/toml'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'toml',
  displayName: 'TOML',
  parser,
}

export default lang
