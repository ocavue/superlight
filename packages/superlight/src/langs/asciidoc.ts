import { parser } from 'lezer-grammars/asciidoc'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'asciidoc',
  displayName: 'AsciiDoc',
  aliases: ['adoc'],
  parser,
}

export default lang
