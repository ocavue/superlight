import { parser } from 'lezer-grammars/solidity'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'solidity',
  displayName: 'Solidity',
  parser,
}

export default lang
