import { parser } from 'lezer-grammars/typescript'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'typescript',
  displayName: 'TypeScript',
  aliases: ['ts', 'cts', 'mts'],
  parser,
}

export default lang
