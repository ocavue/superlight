import { parser } from 'lezer-grammars/sdbl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'sdbl',
  displayName: '1C Query Language (SDBL)',
  aliases: ['1c-query'],
  parser,
}

export default lang
