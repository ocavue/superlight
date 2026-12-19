import { parser } from 'lezer-grammars/powerquery'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'powerquery',
  displayName: 'Power Query M',
  parser,
}

export default lang
