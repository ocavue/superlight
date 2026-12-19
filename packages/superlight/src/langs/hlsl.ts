import { parser } from 'lezer-grammars/hlsl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'hlsl',
  displayName: 'HLSL',
  parser,
}

export default lang
