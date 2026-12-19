import { parser } from 'lezer-grammars/crystal'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'crystal',
  displayName: 'Crystal',
  parser,
}

export default lang
