import { parser } from 'lezer-grammars/scala'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'scala',
  displayName: 'Scala',
  parser,
}

export default lang
