import { parser } from 'lezer-grammars/hcl'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'hcl',
  displayName: 'HCL',
  aliases: ['terraform', 'tf', 'tfvars'],
  parser,
}

export default lang
