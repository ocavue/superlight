import { parser } from 'lezer-grammars/openscad'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'openscad',
  displayName: 'OpenSCAD',
  aliases: ['scad'],
  parser,
}

export default lang
