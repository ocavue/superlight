import { parser } from 'lezer-grammars/angular'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'angular',
  displayName: 'Angular template',
  aliases: ['angular-html'],
  parser,
}

export default lang
