import { parser } from 'lezer-grammars/powershell'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'powershell',
  displayName: 'PowerShell',
  aliases: ['ps', 'ps1', 'pwsh'],
  parser,
}

export default lang
