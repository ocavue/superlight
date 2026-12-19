import { parser } from 'lezer-grammars/cue'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'cue',
  displayName: 'CUE',
  parser,
}

export default lang
