import { createPierreRules } from '../families/pierre.ts'
import type { LezerTheme } from '../types.ts'

// Copied from https://github.com/pierrecomputer/pierre/blob/027cd280268adf0e6ed63589417fb3e7263781fa/packages/theme/src/roles/lightSoft.ts#L63-L83
export const theme: LezerTheme = {
  name: 'pierre-light-soft',
  displayName: 'Pierre Light Soft',
  type: 'light',
  fg: '#525252',
  bg: '#ffffff',
  rules: /* @__PURE__ */ createPierreRules({
    comment: '#8a8a8a',
    string: '#0dbe4e',
    number: '#08c0ef',
    keyword: '#ff678d',
    regexp: '#00c5d2',
    func: '#9d6afb',
    type: '#d568ea',
    variable: '#fe8c2c',
    operator: '#68cdf2',
    punctuation: '#737373',
    constant: '#ffca00',
    parameter: '#737373',
    namespace: '#ffab16',
    decorator: '#69b1ff',
    escape: '#00cab1',
    invalid: '#171717',
    tag: '#ff5d36',
    attribute: '#07c480',
  }),
}
