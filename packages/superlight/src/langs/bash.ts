import { parser } from 'lezer-grammars/bash'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'bash',
  displayName: 'Bash',
  aliases: ['shellscript', 'sh', 'shell', 'zsh'],
  parser,
}

export default lang
