import { parser } from 'lezer-grammars/elixir'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'elixir',
  displayName: 'Elixir',
  parser,
}

export default lang
