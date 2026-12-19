import { parser } from 'lezer-grammars/logo'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'logo',
  displayName: 'Logo',
  parser,
}

export default lang
