import { parser } from 'lezer-grammars/gdresource'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'gdresource',
  displayName: 'Godot resource',
  aliases: ['tscn', 'tres'],
  parser,
}

export default lang
