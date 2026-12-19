import { parser } from 'lezer-grammars/properties'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'properties',
  displayName: 'Java properties',
  parser,
}

export default lang
