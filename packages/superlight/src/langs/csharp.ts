import { parser } from 'lezer-grammars/csharp'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'csharp',
  displayName: 'C#',
  aliases: ['c#', 'cs'],
  parser,
}

export default lang
