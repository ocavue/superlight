import { parser } from 'lezer-grammars/svelte'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'svelte',
  displayName: 'Svelte',
  parser,
}

export default lang
