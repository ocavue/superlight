import { parser } from 'lezer-grammars/julia'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'julia',
  displayName: 'Julia',
  aliases: ['jl'],
  parser,
}

export default lang
