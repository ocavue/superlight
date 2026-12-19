import { createPierreRules } from '../families/pierre.ts'
import type { LezerTheme } from '../types.ts'

// Copied from https://github.com/pierrecomputer/pierre/blob/027cd280268adf0e6ed63589417fb3e7263781fa/packages/theme/src/roles/dark.ts#L63-L83
export const theme: LezerTheme = {
  name: 'pierre-dark',
  displayName: 'Pierre Dark',
  type: 'dark',
  fg: '#fafafa',
  bg: '#0a0a0a',
  rules: /* @__PURE__ */ createPierreRules({
    comment: '#737373',
    string: '#5ecc71',
    number: '#68cdf2',
    keyword: '#ff678d',
    regexp: '#64d1db',
    func: '#9d6afb',
    type: '#d568ea',
    variable: '#ffa359',
    operator: '#08c0ef',
    punctuation: '#636363',
    constant: '#ffd452',
    parameter: '#a3a3a3',
    namespace: '#ffab16',
    decorator: '#69b1ff',
    escape: '#61d5c0',
    invalid: '#fafafa',
    tag: '#ff855e',
    attribute: '#60d199',
  }),
}
