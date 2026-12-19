import { parser } from 'lezer-grammars/erlang'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'erlang',
  displayName: 'Erlang',
  aliases: ['erl'],
  parser,
}

export default lang
