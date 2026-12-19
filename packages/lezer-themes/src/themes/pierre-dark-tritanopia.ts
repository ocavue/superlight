import { createPierreRules } from '../families/pierre.ts'
import type { LezerTheme } from '../types.ts'

// Copied from https://github.com/pierrecomputer/pierre/blob/027cd280268adf0e6ed63589417fb3e7263781fa/packages/theme/src/roles/tritanopiaDark.ts#L24-L43
export const theme: LezerTheme = {
  name: 'pierre-dark-tritanopia',
  displayName: 'Pierre Dark Tritanopia',
  type: 'dark',
  fg: '#fafafa',
  bg: '#0a0a0a',
  rules: /* @__PURE__ */ createPierreRules({
    comment: '#737373',
    string: '#92dde4',
    number: '#69b1ff',
    keyword: '#d568ea',
    regexp: '#64d1db',
    func: '#97c4ff',
    type: '#ea68bc',
    variable: '#ff855e',
    operator: '#00c5d2',
    punctuation: '#636363',
    constant: '#ffcc81',
    parameter: '#a3a3a3',
    namespace: '#ff855e',
    decorator: '#69b1ff',
    escape: '#64d1db',
    invalid: '#fafafa',
    tag: '#ff855e',
    attribute: '#64d1db',
  }),
}
