import { parser } from 'lezer-grammars/batch'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'batch',
  displayName: 'Windows batch file',
  aliases: ['bat', 'cmd'],
  parser,
}

export default lang
