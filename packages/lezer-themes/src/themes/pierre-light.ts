import { createPierreRules } from '../families/pierre.ts'
import type { LezerTheme } from '../types.ts'

// Copied from https://github.com/pierrecomputer/pierre/blob/027cd280268adf0e6ed63589417fb3e7263781fa/packages/theme/src/roles/light.ts#L63-L83
export const theme: LezerTheme = {
  name: 'pierre-light',
  displayName: 'Pierre Light',
  type: 'light',
  fg: '#0a0a0a',
  bg: '#ffffff',
  rules: /* @__PURE__ */ createPierreRules({
    comment: '#737373',
    string: '#199f43',
    number: '#1ca1c7',
    keyword: '#d32a61',
    regexp: '#17a5af',
    func: '#693acf',
    type: '#a631be',
    variable: '#d47628',
    operator: '#08c0ef',
    punctuation: '#636363',
    constant: '#d5a910',
    parameter: '#636363',
    namespace: '#d5901c',
    decorator: '#1a85d4',
    escape: '#16a994',
    invalid: '#0a0a0a',
    tag: '#d5512f',
    attribute: '#18a46c',
  }),
}
