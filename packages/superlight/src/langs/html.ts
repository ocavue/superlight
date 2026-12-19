import { configureHtmlNesting, parser as htmlParser } from 'lezer-grammars/html'
import type { Language } from 'lezer-highlighter'

const parser = htmlParser.configure({ wrap: configureHtmlNesting() })

const lang: Language = {
  name: 'html',
  displayName: 'HTML',
  aliases: ['html-derivative'],
  parser,
}

export default lang
