import { parser } from 'lezer-grammars/lean'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'lean',
  displayName: 'Lean 4',
  aliases: ['lean4'],
  parser,
}

export default lang
