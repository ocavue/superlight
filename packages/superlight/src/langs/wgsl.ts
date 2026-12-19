import { parser } from 'lezer-grammars/wgsl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'wgsl',
  displayName: 'WGSL',
  parser,
}

export default lang
