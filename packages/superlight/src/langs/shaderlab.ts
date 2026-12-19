import { parser } from 'lezer-grammars/shaderlab'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'shaderlab',
  displayName: 'ShaderLab',
  aliases: ['shader'],
  parser,
}

export default lang
