import { parser } from 'lezer-grammars/jssm'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'jssm',
  displayName: 'JSSM',
  aliases: ['fsl'],
  parser,
}

export default lang
