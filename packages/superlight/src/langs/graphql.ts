import { parser } from 'lezer-grammars/graphql'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'graphql',
  displayName: 'GraphQL',
  aliases: ['gql'],
  parser,
}

export default lang
