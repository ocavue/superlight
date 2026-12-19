import { parser } from 'lezer-grammars/dream-maker'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'dream-maker',
  displayName: 'Dream Maker',
  parser,
}

export default lang
