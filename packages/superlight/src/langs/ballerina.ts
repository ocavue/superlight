import { parser } from 'lezer-grammars/ballerina'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'ballerina',
  displayName: 'Ballerina',
  parser,
}

export default lang
