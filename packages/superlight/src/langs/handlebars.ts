import { parser } from 'lezer-grammars/handlebars'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'handlebars',
  displayName: 'Handlebars template',
  aliases: ['hbs'],
  parser,
}

export default lang
