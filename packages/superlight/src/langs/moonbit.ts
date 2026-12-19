import { parser } from 'lezer-grammars/moonbit'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'moonbit',
  displayName: 'MoonBit',
  aliases: ['mbt', 'mbti'],
  parser,
}

export default lang
