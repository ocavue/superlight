import { parser } from 'lezer-grammars/dockerfile'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'dockerfile',
  displayName: 'Dockerfile',
  aliases: ['docker'],
  parser,
}

export default lang
