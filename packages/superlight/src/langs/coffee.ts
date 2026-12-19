import { parser } from 'lezer-grammars/coffee'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'coffee',
  displayName: 'CoffeeScript',
  aliases: ['coffeescript'],
  parser,
}

export default lang
