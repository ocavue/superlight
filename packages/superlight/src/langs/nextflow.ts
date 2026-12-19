import { parser } from 'lezer-grammars/nextflow'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'nextflow',
  displayName: 'Nextflow',
  aliases: ['nf'],
  parser,
}

export default lang
