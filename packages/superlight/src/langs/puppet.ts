import { parser } from 'lezer-grammars/puppet'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'puppet',
  displayName: 'Puppet',
  parser,
}

export default lang
