import { parser } from 'lezer-grammars/nix'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'nix',
  displayName: 'Nix',
  parser,
}

export default lang
