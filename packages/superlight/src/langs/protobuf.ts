import { parser } from 'lezer-grammars/protobuf'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'protobuf',
  displayName: 'Protocol Buffers',
  aliases: ['proto'],
  parser,
}

export default lang
