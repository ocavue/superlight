import { createPierreRules } from '../families/pierre.ts'
import type { LezerTheme } from '../types.ts'

// Copied from https://github.com/pierrecomputer/pierre/blob/027cd280268adf0e6ed63589417fb3e7263781fa/packages/theme/src/roles/protanDeutanDark.ts#L35-L54
export const theme: LezerTheme = {
  name: 'pierre-dark-protanopia-deuteranopia',
  displayName: 'Pierre Dark Protanopia & Deuteranopia',
  type: 'dark',
  fg: '#fafafa',
  bg: '#0a0a0a',
  rules: /* @__PURE__ */ createPierreRules({
    comment: '#737373',
    string: '#97c4ff',
    number: '#96d9f6',
    keyword: '#b969f3',
    regexp: '#68cdf2',
    func: '#ba8ffd',
    type: '#e290f0',
    variable: '#ffa359',
    operator: '#08c0ef',
    punctuation: '#636363',
    constant: '#ffcc81',
    parameter: '#a3a3a3',
    namespace: '#ffbc56',
    decorator: '#69b1ff',
    escape: '#64d1db',
    invalid: '#fafafa',
    tag: '#ffa359',
    attribute: '#ffbc56',
  }),
}
