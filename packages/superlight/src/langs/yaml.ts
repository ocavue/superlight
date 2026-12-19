import { parser } from 'lezer-grammars/yaml'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'yaml',
  displayName: 'YAML',
  aliases: ['yml'],
  parser,
}

export default lang
