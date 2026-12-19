import { parser } from 'lezer-grammars/splunk'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'splunk',
  displayName: 'Splunk SPL',
  aliases: ['spl'],
  parser,
}

export default lang
