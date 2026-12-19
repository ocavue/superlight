import { parser } from 'lezer-grammars/vue-vine'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'vue-vine',
  displayName: 'Vue Vine',
  parser,
}

export default lang
