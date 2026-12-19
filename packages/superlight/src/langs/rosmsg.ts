import { parser } from 'lezer-grammars/rosmsg'
import type { Language } from 'lezer-highlighter'

const lang: Language = {
  name: 'rosmsg',
  displayName: 'ROS Interface',
  parser,
}

export default lang
