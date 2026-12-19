import { parser } from 'lezer-grammars/wikitext'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'wikitext',
  displayName: 'Wikitext',
  aliases: ['mediawiki', 'wiki'],
  parser,
}

export default lang
