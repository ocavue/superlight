import { parser } from 'lezer-grammars/objective-c'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'objective-c',
  displayName: 'Objective-C and Objective-C++',
  aliases: ['objc'],
  parser,
}

export default lang
