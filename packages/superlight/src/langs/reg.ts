import { parser } from 'lezer-grammars/reg'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'reg',
  displayName: 'Windows Registry (.reg)',
  parser,
}

export default lang
