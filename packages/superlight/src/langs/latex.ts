import { parser } from 'lezer-grammars/latex'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'latex',
  displayName: 'LaTeX',
  aliases: ['tex'],
  parser,
}

export default lang
