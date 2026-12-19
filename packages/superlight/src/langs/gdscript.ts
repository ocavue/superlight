import { parser } from 'lezer-grammars/gdscript'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'gdscript',
  displayName: 'GDScript',
  aliases: ['gd'],
  parser,
}

export default lang
