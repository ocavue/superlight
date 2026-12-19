import { parser } from 'lezer-grammars/clojure'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'clojure',
  displayName: 'Clojure',
  aliases: ['clj'],
  parser,
}

export default lang
