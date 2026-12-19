import { parser } from 'lezer-grammars/vue'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'vue',
  displayName: 'Vue',
  parser,
}

export default lang
