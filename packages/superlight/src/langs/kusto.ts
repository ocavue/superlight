import { parser } from 'lezer-grammars/kusto'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'kusto',
  displayName: 'Kusto Query Language',
  aliases: ['kql'],
  parser,
}

export default lang
