import { parser } from 'lezer-grammars/gdshader'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'gdshader',
  displayName: 'Godot shading language',
  parser,
}

export default lang
