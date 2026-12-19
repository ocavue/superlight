import { parser } from 'lezer-grammars/glsl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'glsl',
  displayName: 'GLSL',
  parser,
}

export default lang
