import { parser } from 'lezer-grammars/xml'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'xml',
  displayName: 'XML',
  aliases: ['xsl'],
  parser,
}

export default lang
