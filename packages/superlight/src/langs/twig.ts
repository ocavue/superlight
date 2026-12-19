import { parser } from 'lezer-grammars/twig'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'twig',
  displayName: 'Twig',
  parser,
}

export default lang
