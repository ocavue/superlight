import { parser } from 'lezer-grammars/prisma'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'prisma',
  displayName: 'Prisma schema',
  parser,
}

export default lang
