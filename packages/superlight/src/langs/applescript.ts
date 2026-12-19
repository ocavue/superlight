import { parser } from 'lezer-grammars/applescript'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'applescript',
  displayName: 'AppleScript',
  parser,
}

export default lang
