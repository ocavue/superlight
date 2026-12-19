import { parser } from 'lezer-grammars/astro'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'astro',
  displayName: 'Astro',
  parser,
}

export default lang
