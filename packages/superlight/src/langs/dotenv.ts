import { parser } from 'lezer-grammars/dotenv'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'dotenv',
  displayName: 'dotenv',
  parser,
}

export default lang
