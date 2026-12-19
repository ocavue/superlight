import { parser } from 'lezer-grammars/talonscript'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'talonscript',
  displayName: 'TalonScript',
  aliases: ['talon'],
  parser,
}

export default lang
