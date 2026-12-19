import { parser } from 'lezer-grammars/beancount'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'beancount',
  displayName: 'Beancount',
  parser,
}

export default lang
