import { parser } from 'lezer-grammars/ssh-config'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'ssh-config',
  displayName: 'OpenSSH config',
  parser,
}

export default lang
