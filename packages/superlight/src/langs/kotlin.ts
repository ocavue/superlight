import { parser } from 'lezer-grammars/kotlin'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'kotlin',
  displayName: 'Kotlin',
  aliases: ['kt', 'kts'],
  parser,
}

export default lang
