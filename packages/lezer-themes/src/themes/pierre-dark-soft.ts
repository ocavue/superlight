import { createPierreRules } from '../families/pierre.ts'
import type { LezerTheme } from '../types.ts'

// Copied from https://github.com/pierrecomputer/pierre/blob/027cd280268adf0e6ed63589417fb3e7263781fa/packages/theme/src/roles/darkSoft.ts#L63-L83
export const theme: LezerTheme = {
  name: 'pierre-dark-soft',
  displayName: 'Pierre Dark Soft',
  type: 'dark',
  fg: '#d4d4d4',
  bg: '#171717',
  rules: /* @__PURE__ */ createPierreRules({
    comment: '#636363',
    string: '#8cda94',
    number: '#96d9f6',
    keyword: '#ff91a8',
    regexp: '#92dde4',
    func: '#ba8ffd',
    type: '#e290f0',
    variable: '#ffba82',
    operator: '#68cdf2',
    punctuation: '#737373',
    constant: '#ffde80',
    parameter: '#8a8a8a',
    namespace: '#ffbc56',
    decorator: '#97c4ff',
    escape: '#8fe0d0',
    invalid: '#d4d4d4',
    tag: '#ffa685',
    attribute: '#8eddb2',
  }),
}
